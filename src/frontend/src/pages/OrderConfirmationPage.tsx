import { useParams, useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

export default function OrderConfirmationPage() {
  const { orderId } = useParams({ from: '/order-confirmation/$orderId' });
  const navigate = useNavigate();

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-2xl">
        <Card>
          <CardContent className="p-12 text-center">
            <div className="mb-6 flex justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
                <CheckCircle className="h-12 w-12 text-green-600" />
              </div>
            </div>
            <h1 className="mb-4 text-3xl font-bold">Order Confirmed!</h1>
            <p className="mb-2 text-lg text-muted-foreground">
              Thank you for your order. We've received it and will process it shortly.
            </p>
            <p className="mb-8 text-sm text-muted-foreground">
              Order ID: <span className="font-mono font-semibold">#{orderId}</span>
            </p>
            <div className="space-y-3">
              <Button
                size="lg"
                className="w-full"
                onClick={() => navigate({ to: '/shop' })}
              >
                Continue Shopping
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="w-full"
                onClick={() => navigate({ to: '/' })}
              >
                Return to Home
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
