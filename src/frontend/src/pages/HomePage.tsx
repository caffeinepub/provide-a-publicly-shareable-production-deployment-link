import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { ArrowRight, Trophy, Zap, Shield } from 'lucide-react';
import { useGetProducts } from '@/hooks/useQueries';
import ProductCard from '@/components/ProductCard';

export default function HomePage() {
  const navigate = useNavigate();
  const { data: products, isLoading } = useGetProducts();

  const featuredProducts = products?.slice(0, 4) || [];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-charcoal-dark via-charcoal to-charcoal-dark">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/assets/generated/hero-basketball-court.dim_1600x600.png"
            alt="Basketball Court"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="container relative py-24 md:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-cream md:text-6xl">
              Elevate Your Game
            </h1>
            <p className="mb-8 text-lg text-cream/80 md:text-xl">
              Premium basketball gear for players who refuse to settle. From the court to the streets, we've got you covered.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button 
                size="lg" 
                className="gap-2 text-lg"
                onClick={() => navigate({ to: '/shop' })}
              >
                Shop Now
                <ArrowRight className="h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="gap-2 text-lg border-cream text-cream hover:bg-cream hover:text-charcoal-dark"
                onClick={() => navigate({ to: '/shop' })}
              >
                View Collection
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-hoop-orange to-transparent" />
      </section>

      {/* Features Section */}
      <section className="border-b border-court-line bg-background py-16">
        <div className="container">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-hoop-orange/10">
                <Trophy className="h-8 w-8 text-hoop-orange" />
              </div>
              <h3 className="mb-2 text-xl font-bold">Premium Quality</h3>
              <p className="text-muted-foreground">
                Only the best gear for serious players. Every product is carefully selected for performance.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-hoop-orange/10">
                <Zap className="h-8 w-8 text-hoop-orange" />
              </div>
              <h3 className="mb-2 text-xl font-bold">Fast Shipping</h3>
              <p className="text-muted-foreground">
                Get your gear fast. We process and ship orders within 24 hours.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-hoop-orange/10">
                <Shield className="h-8 w-8 text-hoop-orange" />
              </div>
              <h3 className="mb-2 text-xl font-bold">Secure Checkout</h3>
              <p className="text-muted-foreground">
                Shop with confidence. Your information is always protected.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Featured Products</h2>
            <p className="text-lg text-muted-foreground">
              Check out our most popular items
            </p>
          </div>
          
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-hoop-orange border-t-transparent mx-auto mb-4" />
                <p className="text-muted-foreground">Loading products...</p>
              </div>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id.toString()} product={product} />
              ))}
            </div>
          )}

          <div className="mt-12 text-center">
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => navigate({ to: '/shop' })}
            >
              View All Products
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-court-line bg-gradient-to-br from-hoop-orange to-hoop-orange-dark py-16 text-white">
        <div className="container text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">Ready to Dominate?</h2>
          <p className="mb-8 text-lg text-white/90">
            Join thousands of players who trust us for their basketball gear.
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            className="gap-2"
            onClick={() => navigate({ to: '/shop' })}
          >
            Start Shopping
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}
