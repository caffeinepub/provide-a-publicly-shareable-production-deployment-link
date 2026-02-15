import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetProduct } from '@/hooks/useQueries';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Minus, Plus, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '@/state/cart';
import { toast } from 'sonner';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

export default function ProductDetailPage() {
  const { productId } = useParams({ from: '/product/$productId' });
  const navigate = useNavigate();
  const { data: product, isLoading, error } = useGetProduct(BigInt(productId));
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    if (product) {
      addItem(product, quantity);
      toast.success('Added to cart', {
        description: `${quantity} × ${product.name} added to your cart.`,
      });
    }
  };

  if (error) {
    return (
      <div className="container py-12">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Failed to load product. Please try again later.
          </AlertDescription>
        </Alert>
        <Button 
          variant="outline" 
          className="mt-4"
          onClick={() => navigate({ to: '/shop' })}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Shop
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
            <p className="text-muted-foreground">Loading product...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container py-12">
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>Product not found.</AlertDescription>
        </Alert>
        <Button 
          variant="outline" 
          className="mt-4"
          onClick={() => navigate({ to: '/shop' })}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Shop
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <Button 
        variant="ghost" 
        className="mb-6"
        onClick={() => navigate({ to: '/shop' })}
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Shop
      </Button>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="aspect-square overflow-hidden rounded-lg bg-muted">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col">
          <h1 className="mb-4 text-4xl font-bold">{product.name}</h1>
          <p className="mb-6 text-3xl font-bold text-hoop-orange">
            ${(Number(product.priceCents) / 100).toFixed(2)}
          </p>

          <div className="mb-6 border-t border-court-line pt-6">
            <h2 className="mb-2 text-lg font-semibold">Description</h2>
            <p className="text-muted-foreground">{product.description}</p>
          </div>

          <div className="mb-6 border-t border-court-line pt-6">
            <h2 className="mb-2 text-lg font-semibold">Stock</h2>
            <p className="text-muted-foreground">
              {Number(product.stock) > 0 ? (
                <span className="text-green-600 font-medium">In Stock ({Number(product.stock)} available)</span>
              ) : (
                <span className="text-destructive font-medium">Out of Stock</span>
              )}
            </p>
          </div>

          <div className="mb-6 flex items-center gap-4">
            <div className="flex items-center rounded-lg border border-court-line">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-12 text-center font-semibold">{quantity}</span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setQuantity(Math.min(Number(product.stock), quantity + 1))}
                disabled={quantity >= Number(product.stock)}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <Button
            size="lg"
            className="gap-2"
            onClick={handleAddToCart}
            disabled={Number(product.stock) === 0}
          >
            <ShoppingCart className="h-5 w-5" />
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}
