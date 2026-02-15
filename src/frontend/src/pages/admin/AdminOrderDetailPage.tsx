import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetOrder, useUpdateOrderStatus } from '@/hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { OrderStatus } from '@/backend';
import { toast } from 'sonner';

const statusColors: Record<string, string> = {
  new_: 'bg-blue-100 text-blue-800 hover:bg-blue-100',
  processing: 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100',
  shipped: 'bg-green-100 text-green-800 hover:bg-green-100',
  cancelled: 'bg-red-100 text-red-800 hover:bg-red-100',
};

const statusLabels: Record<string, string> = {
  new_: 'New',
  processing: 'Processing',
  shipped: 'Shipped',
  cancelled: 'Cancelled',
};

export default function AdminOrderDetailPage() {
  const { orderId } = useParams({ from: '/admin/orders/$orderId' });
  const navigate = useNavigate();
  const { data: order, isLoading, error } = useGetOrder(BigInt(orderId));
  const updateStatusMutation = useUpdateOrderStatus();
  const [selectedStatus, setSelectedStatus] = useState<string>('');

  const handleUpdateStatus = async () => {
    if (!selectedStatus || !order) return;

    try {
      await updateStatusMutation.mutateAsync({
        orderId: order.id,
        newStatus: selectedStatus as OrderStatus,
      });
      toast.success('Order status updated successfully');
    } catch (error) {
      toast.error('Failed to update order status');
    }
  };

  if (error) {
    return (
      <div className="container py-12">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Failed to load order. Please try again later.
          </AlertDescription>
        </Alert>
        <Button 
          variant="outline" 
          className="mt-4"
          onClick={() => navigate({ to: '/admin/orders' })}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Orders
        </Button>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="container py-12">
        <div className="flex items-center justify-center py-24">
          <div className="text-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-hoop-orange border-t-transparent mx-auto mb-4" />
            <p className="text-muted-foreground">Loading order...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container py-12">
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>Order not found.</AlertDescription>
        </Alert>
        <Button 
          variant="outline" 
          className="mt-4"
          onClick={() => navigate({ to: '/admin/orders' })}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Orders
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <Button 
        variant="ghost" 
        className="mb-6"
        onClick={() => navigate({ to: '/admin/orders' })}
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Orders
      </Button>

      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="mb-2 text-4xl font-bold">Order #{order.id.toString()}</h1>
          <p className="text-muted-foreground">
            Placed on {new Date(Number(order.createdAt) / 1000000).toLocaleString()}
          </p>
        </div>
        <Badge className={statusColors[order.status]}>
          {statusLabels[order.status] || order.status}
        </Badge>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Order Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {order.items.map(([item]) => (
                  <div key={item.productId.toString()} className="flex justify-between border-b border-court-line pb-4 last:border-0 last:pb-0">
                    <div>
                      <p className="font-semibold">{item.productName}</p>
                      <p className="text-sm text-muted-foreground">
                        Quantity: {item.quantity.toString()}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        ${(Number(item.priceCents) / 100).toFixed(2)} each
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-hoop-orange">
                        ${((Number(item.priceCents) * Number(item.quantity)) / 100).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 border-t border-court-line pt-4">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-hoop-orange">${(Number(order.totalCents) / 100).toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Customer Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div>
                <p className="text-sm font-semibold text-muted-foreground">Name</p>
                <p>{order.customerInfo.name}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-muted-foreground">Email</p>
                <p>{order.customerInfo.email}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Shipping Address</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{order.customerInfo.address}</p>
              <p>
                {order.customerInfo.city}, {order.customerInfo.state} {order.customerInfo.zip}
              </p>
              <p>{order.customerInfo.country}</p>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-20">
            <CardHeader>
              <CardTitle>Update Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select new status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new_">New</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="shipped">Shipped</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button
                className="w-full"
                onClick={handleUpdateStatus}
                disabled={!selectedStatus || updateStatusMutation.isPending}
              >
                {updateStatusMutation.isPending ? 'Updating...' : 'Update Status'}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
