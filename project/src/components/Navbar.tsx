import { ShoppingCart, Phone, MapPin, Menu as MenuIcon, X } from 'lucide-react';
import { useState } from 'react';

type NavbarProps = {
  cartCount: number;
  onCartClick: () => void;
  onMenuClick: () => void;
};

export default function Navbar({ cartCount, onCartClick, onMenuClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Home', id: 'hero' },
    { label: 'Menu', id: 'menu' },
    { label: 'About', id: 'about' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-stone-900/95 backdrop-blur-md border-b border-amber-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#hero" onClick={(e) => handleNavClick(e, 'hero')} className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/30 group-hover:scale-110 transition-transform">
              <span className="text-stone-900 font-black text-lg">CP</span>
            </div>
            <div className="hidden sm:block">
              <span className="text-amber-400 font-bold text-lg leading-none block">Chicken Parliament</span>
              <span className="text-stone-400 text-xs">Benin's Finest Chicken</span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className="text-stone-300 hover:text-amber-400 transition-colors font-medium text-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+2347040835797"
              className="hidden lg:flex items-center gap-2 text-stone-300 hover:text-amber-400 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium">+234 704 083 5797</span>
            </a>

            <button
              onClick={onCartClick}
              className="relative bg-amber-500 hover:bg-amber-400 text-stone-900 p-2.5 rounded-xl transition-all shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 hover:scale-105"
              aria-label="Open cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-stone-300 hover:text-amber-400 transition-colors p-1"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-2 animate-[fadeIn_0.2s_ease-out]">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className="text-stone-300 hover:text-amber-400 transition-colors font-medium py-2 px-3 rounded-lg hover:bg-stone-800"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:+2347040835797"
              className="text-stone-300 hover:text-amber-400 transition-colors font-medium py-2 px-3 rounded-lg hover:bg-stone-800 flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              +234 704 083 5797
            </a>
            <div className="text-stone-400 text-sm py-2 px-3 flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Benin, Nigeria
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
