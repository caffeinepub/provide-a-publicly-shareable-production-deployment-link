import { useGetAllOrders } from '@/hooks/useQueries';
import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';
import type { OrderStatus } from '@/backend';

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

export default function AdminOrdersPage() {
  const navigate = useNavigate();
  const { data: orders, isLoading, error } = useGetAllOrders();

  const sortedOrders = orders ? [...orders].sort((a, b) => Number(b.createdAt - a.createdAt)) : [];

  if (error) {
    return (
      <div className="container py-12">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Failed to load orders. Please try again later.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <div className="mb-8">
        <h1 className="mb-2 text-4xl font-bold">Order Management</h1>
        <p className="text-lg text-muted-foreground">
          View and manage all customer orders
        </p>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-24">
          <div className="text-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-hoop-orange border-t-transparent mx-auto mb-4" />
            <p className="text-muted-foreground">Loading orders...</p>
          </div>
        </div>
      ) : sortedOrders.length > 0 ? (
        <div className="space-y-4">
          {sortedOrders.map((order) => (
            <Card
              key={order.id.toString()}
              className="cursor-pointer transition-all hover:shadow-lg hover:shadow-hoop-orange/20"
              onClick={() => navigate({ to: '/admin/orders/$orderId', params: { orderId: order.id.toString() } })}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="mb-2 flex items-center gap-3">
                      <h3 className="text-lg font-semibold">Order #{order.id.toString()}</h3>
                      <Badge className={statusColors[order.status]}>
                        {statusLabels[order.status] || order.status}
                      </Badge>
                    </div>
                    <div className="grid gap-1 text-sm text-muted-foreground">
                      <p>Customer: {order.customerInfo.name}</p>
                      <p>Email: {order.customerInfo.email}</p>
                      <p>Date: {new Date(Number(order.createdAt) / 1000000).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-hoop-orange">
                      ${(Number(order.totalCents) / 100).toFixed(2)}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="py-24 text-center">
          <p className="text-lg text-muted-foreground">No orders yet.</p>
        </div>
      )}
    </div>
  );
}
