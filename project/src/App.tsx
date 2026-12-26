import { useState } from 'react';
import { Phone } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Menu from '@/components/Menu';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import CheckoutModal from '@/components/CheckoutModal';
import OrderTracker from '@/components/OrderTracker';
import { useCart } from '@/hooks/useCart';

function App() {
  const cart = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [trackerOrderId, setTrackerOrderId] = useState<string | null>(null);

  const handleAddToCart = (item: Parameters<typeof cart.addItem>[0]) => {
    cart.addItem(item);
    setCartOpen(true);
  };

  const handleCheckout = () => {
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  const handleOrderComplete = (orderId: string) => {
    setCheckoutOpen(false);
    setTrackerOrderId(orderId);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar
        cartCount={cart.totalItems}
        onCartClick={() => setCartOpen(true)}
        onMenuClick={() => {}}
      />

      <main>
        <Hero
          onOrderClick={() =>
            document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })
          }
        />
        <Menu onAddToCart={handleAddToCart} />
        <About />
        <Contact />
      </main>

      {/* Floating call button */}
      <a
        href="tel:+2347040835797"
        aria-label="Call Chicken Parliament to place an order"
        className="fixed bottom-6 right-6 z-50 group"
      >
        <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-30" />
        <span className="relative flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold pl-4 pr-5 py-4 rounded-full shadow-2xl shadow-green-900/40 transition-all hover:scale-105">
          <Phone className="w-5 h-5" />
          <span className="hidden sm:inline text-sm">Call to Order</span>
        </span>
      </a>

      <Footer />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart.items}
        totalPrice={cart.totalPrice}
        onIncrement={cart.incrementItem}
        onDecrement={cart.decrementItem}
        onRemove={cart.removeItem}
        onCheckout={handleCheckout}
      />

      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        items={cart.items}
        totalPrice={cart.totalPrice}
        onOrderComplete={handleOrderComplete}
        onClearCart={cart.clearCart}
      />

      <OrderTracker
        orderId={trackerOrderId}
        onClose={() => setTrackerOrderId(null)}
      />
    </div>
  );
}

export default App;
