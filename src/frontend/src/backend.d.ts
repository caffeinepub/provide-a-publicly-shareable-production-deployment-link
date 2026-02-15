import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type OrderId = bigint;
export interface ProductLineItem {
    productId: ProductId;
    productName: string;
    quantity: bigint;
    priceCents: bigint;
}
export type Time = bigint;
export interface OrderDetails {
    id: OrderId;
    customerInfo: CustomerInfo;
    status: OrderStatus;
    owner: Principal;
    createdAt: Time;
    totalCents: bigint;
    items: Array<[ProductLineItem, bigint]>;
}
export type ProductId = bigint;
export interface CustomerInfo {
    zip: string;
    country: string;
    city: string;
    name: string;
    email: string;
    state: string;
    address: string;
}
export interface UserProfile {
    zip: string;
    country: string;
    city: string;
    name: string;
    email: string;
    state: string;
    address: string;
}
export interface Product {
    id: ProductId;
    name: string;
    description: string;
    stock: bigint;
    imageUrl: string;
    priceCents: bigint;
}
export enum OrderStatus {
    new_ = "new",
    shipped = "shipped",
    cancelled = "cancelled",
    processing = "processing"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addProduct(product: Product): Promise<ProductId>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteProduct(productId: ProductId): Promise<void>;
    getAllOrders(): Promise<Array<OrderDetails>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getOrder(orderId: OrderId): Promise<OrderDetails>;
    getOrdersByStatus(status: OrderStatus): Promise<Array<OrderDetails>>;
    getProduct(productId: ProductId): Promise<Product>;
    getProducts(): Promise<Array<Product>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    placeOrder(customerInfo: CustomerInfo, lineItems: Array<[ProductId, bigint]>, totalCents: bigint): Promise<OrderId>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateOrderStatus(orderId: OrderId, newStatus: OrderStatus): Promise<void>;
    updateProduct(product: Product): Promise<void>;
}
