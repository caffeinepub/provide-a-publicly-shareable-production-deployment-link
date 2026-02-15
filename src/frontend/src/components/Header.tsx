import { Link, useNavigate } from '@tanstack/react-router';
import { ShoppingCart, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/state/cart';
import AuthButton from './AuthButton';
import { useGetCallerUserRole } from '@/hooks/useQueries';
import { copyCurrentUrlToClipboard } from '@/utils/publicShareUrl';
import { toast } from 'sonner';

export default function Header() {
  const navigate = useNavigate();
  const { items } = useCart();
  const { data: userRole } = useGetCallerUserRole();
  
  const cartItemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const isAdmin = userRole === 'admin';

  const handleShare = async () => {
    const success = await copyCurrentUrlToClipboard();
    if (success) {
      toast.success('Link copied to clipboard!', {
        description: 'Share this link with anyone to show them the store.',
      });
    } else {
      toast.error('Failed to copy link', {
        description: 'Please try again or copy the URL from your browser.',
      });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-court-line bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <img 
            src="/assets/generated/logo-basketball-wordmark.dim_512x512.png" 
            alt="Logo" 
            className="h-10 w-auto"
          />
        </Link>
        
        <nav className="flex items-center space-x-6">
          <Link 
            to="/" 
            className="text-sm font-medium transition-colors hover:text-hoop-orange"
          >
            Home
          </Link>
          <Link 
            to="/shop" 
            className="text-sm font-medium transition-colors hover:text-hoop-orange"
          >
            Shop
          </Link>
          {isAdmin && (
            <Link 
              to="/admin/orders" 
              className="text-sm font-medium transition-colors hover:text-hoop-orange"
            >
              Admin
            </Link>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="relative"
            onClick={handleShare}
            title="Share this page"
          >
            <Share2 className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="relative"
            onClick={() => navigate({ to: '/cart' })}
          >
            <ShoppingCart className="h-5 w-5" />
            {cartItemCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-hoop-orange text-xs font-bold text-white">
                {cartItemCount}
              </span>
            )}
          </Button>
          <AuthButton />
        </nav>
      </div>
    </header>
  );
}
