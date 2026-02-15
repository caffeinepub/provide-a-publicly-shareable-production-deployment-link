import { SiX, SiFacebook, SiInstagram } from 'react-icons/si';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-court-line bg-charcoal-dark text-cream">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-hoop-orange">Hoops & Gear</h3>
            <p className="text-sm text-cream/80">
              Premium basketball equipment and apparel for players who demand excellence.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/shop" className="text-cream/80 hover:text-hoop-orange transition-colors">All Products</a></li>
              <li><a href="/shop" className="text-cream/80 hover:text-hoop-orange transition-colors">Basketballs</a></li>
              <li><a href="/shop" className="text-cream/80 hover:text-hoop-orange transition-colors">Apparel</a></li>
              <li><a href="/shop" className="text-cream/80 hover:text-hoop-orange transition-colors">Accessories</a></li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-cream/80 hover:text-hoop-orange transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-cream/80 hover:text-hoop-orange transition-colors">Shipping Info</a></li>
              <li><a href="#" className="text-cream/80 hover:text-hoop-orange transition-colors">Returns</a></li>
              <li><a href="#" className="text-cream/80 hover:text-hoop-orange transition-colors">FAQ</a></li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-cream/80 hover:text-hoop-orange transition-colors">
                <SiFacebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-cream/80 hover:text-hoop-orange transition-colors">
                <SiInstagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-cream/80 hover:text-hoop-orange transition-colors">
                <SiX className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-8 border-t border-court-line pt-8 text-center text-sm text-cream/60">
          <p>
            © 2026. Built with <Heart className="inline h-4 w-4 text-hoop-orange" /> using{' '}
            <a href="https://caffeine.ai" target="_blank" rel="noopener noreferrer" className="text-hoop-orange hover:underline">
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
