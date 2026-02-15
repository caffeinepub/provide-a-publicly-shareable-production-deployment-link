import Text "mo:core/Text";
import Array "mo:core/Array";
import List "mo:core/List";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  type ProductId = Nat;
  type OrderId = Nat;

  // User Profile Type
  public type UserProfile = {
    name : Text;
    email : Text;
    address : Text;
    city : Text;
    state : Text;
    zip : Text;
    country : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  module Product {
    public type Product = {
      id : ProductId;
      name : Text;
      description : Text;
      priceCents : Nat;
      imageUrl : Text;
      stock : Nat;
    };

    public func compare(p1 : Product, p2 : Product) : Order.Order {
      Nat.compare(p1.id, p2.id);
    };
  };
  type Product = Product.Product;

  module ProductLineItem {
    public type ProductLineItem = {
      productId : ProductId;
      productName : Text;
      quantity : Nat;
      priceCents : Nat;
    };

    public func compare(l1 : ProductLineItem, l2 : ProductLineItem) : Order.Order {
      Nat.compare(l1.productId, l2.productId);
    };
  };
  type ProductLineItem = ProductLineItem.ProductLineItem;

  module CustomerInfo {
    public type CustomerInfo = {
      name : Text;
      email : Text;
      address : Text;
      city : Text;
      state : Text;
      zip : Text;
      country : Text;
    };

    public func compare(c1 : CustomerInfo, c2 : CustomerInfo) : Order.Order {
      switch (Text.compare(c1.name, c2.name)) {
        case (#equal) {
          switch (Text.compare(c1.email, c2.email)) {
            case (#equal) {
              switch (Text.compare(c1.address, c2.address)) {
                case (#equal) {
                  switch (Text.compare(c1.city, c2.city)) {
                    case (#equal) {
                      switch (Text.compare(c1.state, c2.state)) {
                        case (#equal) {
                          switch (Text.compare(c1.zip, c2.zip)) {
                            case (#equal) { Text.compare(c1.country, c2.country) };
                            case (order) { order };
                          };
                        };
                        case (order) { order };
                      };
                    };
                    case (order) { order };
                  };
                };
                case (order) { order };
              };
            };
            case (order) { order };
          };
        };
        case (order) { order };
      };
    };
  };
  type CustomerInfo = CustomerInfo.CustomerInfo;

  module ProductLineItemList {
    public type ProductLineItemList = List.List<ProductLineItem>;
    public func compare(l1 : ProductLineItemList, l2 : ProductLineItemList) : Order.Order {
      let size1 = l1.size();
      let size2 = l2.size();

      switch (Nat.compare(size1, size2)) {
        case (#equal) {
          if (size1 == 0) { return #equal };
          let array1 = l1.toArray();
          let array2 = l2.toArray();

          func compareByIndex(i : Nat) : Order.Order {
            if (i >= size1) { return #equal };
            let itemComparisonResult = if (i < array1.size() and i < array2.size()) {
              ProductLineItem.compare(array1[i], array2[i]);
            } else {
              #greater;
            };
            switch (itemComparisonResult) {
              case (#equal) { compareByIndex(i + 1) };
              case (_) { itemComparisonResult };
            };
          };
          compareByIndex(0);
        };
        case (order) { order };
      };
    };
  };

  module OrderStatus {
    public type OrderStatus = {
      #new;
      #processing;
      #shipped;
      #cancelled;
    };

    public func compare(status1 : OrderStatus, status2 : OrderStatus) : Order.Order {
      switch (status1, status2) {
        case (#new, #new) { #equal };
        case (#new, _) { #less };
        case (#cancelled, #cancelled) { #equal };
        case (#cancelled, _) { #greater };
        case (#processing, #new) { #greater };
        case (#processing, #shipped) { #less };
        case (#processing, #cancelled) { #less };
        case (#processing, #processing) { #equal };
        case (#shipped, #shipped) { #equal };
        case (#shipped, #cancelled) { #less };
        case (#shipped, _) { #greater };
      };
    };
  };
  type OrderStatus = OrderStatus.OrderStatus;

  module OrderDetails {
    public type OrderDetails = {
      id : OrderId;
      customerInfo : CustomerInfo;
      items : [(ProductLineItem, Nat)];
      totalCents : Nat;
      status : OrderStatus;
      createdAt : Time.Time;
      owner : Principal;
    };

    public func compare(o1 : OrderDetails, o2 : OrderDetails) : Order.Order {
      Nat.compare(o1.id, o2.id);
    };
  };
  type OrderDetails = OrderDetails.OrderDetails;

  let products = Map.empty<ProductId, Product>();
  let orders = Map.empty<OrderId, OrderDetails>();

  // User Profile Management Functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (Principal.compare(caller, user) != #equal and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  func getProductPriceCents(productId : ProductId) : Nat {
    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product does not exist") };
      case (?product) { product.priceCents };
    };
  };

  public shared ({ caller }) func placeOrder(customerInfo : CustomerInfo, lineItems : [(ProductId, Nat)], totalCents : Nat) : async OrderId {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only registered users can place an order");
    };
    if (lineItems.size() == 0) {
      Runtime.trap("Cannot place an order with no line items");
    };
    let orderId = orders.size() + 1;

    let productLineItems = List.empty<(ProductLineItem, Nat)>();
    var calculatedTotal = 0;

    for ((productId, quantity) in lineItems.values()) {
      let productTotal = getProductPriceCents(productId) * quantity;
      calculatedTotal += productTotal;

      let productLineItem : ProductLineItem = {
        productId;
        productName = switch (products.get(productId)) {
          case (?product) { product.name };
          case (null) { Runtime.trap("Product does not exist") };
        };
        quantity;
        priceCents = getProductPriceCents(productId);
      };
      productLineItems.add((productLineItem, quantity));
    };
    if (calculatedTotal != totalCents) {
      Runtime.trap("Invalid order total");
    };

    let newOrder : OrderDetails = {
      id = orderId;
      items = productLineItems.toArray();
      customerInfo;
      totalCents;
      status = #new;
      createdAt = Time.now();
      owner = caller;
    };
    orders.add(orderId, newOrder);
    orderId;
  };

  public query ({ caller }) func getOrder(orderId : OrderId) : async OrderDetails {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only registered users can fetch orders");
    };
    switch (orders.get(orderId)) {
      case (null) { Runtime.trap("Order does not exist") };
      case (?orderDetails) {
        if (Principal.compare(caller, orderDetails.owner) != #equal and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only view your own orders");
        };
        orderDetails;
      };
    };
  };

  public shared ({ caller }) func updateOrderStatus(orderId : OrderId, newStatus : OrderStatus) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admin can update order status");
    };

    switch (orders.get(orderId)) {
      case (null) { Runtime.trap("Order does not exist") };
      case (?order) {
        let updatedOrder : OrderDetails = {
          id = order.id;
          customerInfo = order.customerInfo;
          items = order.items;
          totalCents = order.totalCents;
          status = newStatus;
          createdAt = order.createdAt;
          owner = order.owner;
        };
        orders.add(orderId, updatedOrder);
      };
    };
  };

  public query func getProducts() : async [Product] {
    products.values().toArray().sort();
  };

  public query ({ caller }) func getAllOrders() : async [OrderDetails] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admin can fetch all orders");
    };
    orders.values().toArray().sort();
  };

  public shared ({ caller }) func addProduct(product : Product) : async ProductId {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admin can add products");
    };

    if (products.containsKey(product.id)) { Runtime.trap("Product ID already exists") };

    products.add(product.id, product);
    product.id;
  };

  public query func getProduct(productId : ProductId) : async Product {
    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product does not exist") };
      case (?product) { product };
    };
  };

  public shared ({ caller }) func updateProduct(product : Product) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admin can update products");
    };

    switch (products.get(product.id)) {
      case (null) { Runtime.trap("Product does not exist") };
      case (?_) {
        products.add(product.id, product);
      };
    };
  };

  public shared ({ caller }) func deleteProduct(productId : ProductId) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admin can delete products");
    };

    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product does not exist") };
      case (?_) {
        products.remove(productId);
      };
    };
  };

  public query ({ caller }) func getOrdersByStatus(status : OrderStatus) : async [OrderDetails] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admin can fetch orders by status");
    };

    orders.values().toArray().filter(
      func(order) {
        OrderStatus.compare(order.status, status) == #equal;
      }
    );
  };
};
