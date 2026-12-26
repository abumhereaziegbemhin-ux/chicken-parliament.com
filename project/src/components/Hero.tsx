import { Truck, ShieldCheck, Star, Snowflake } from 'lucide-react';

type HeroProps = {
  onOrderClick: () => void;
};

const snowflakes = Array.from({ length: 24 }, (_, i) => ({
  left: `${(i * 37 + 13) % 100}%`,
  delay: `${(i * 1.7) % 12}s`,
  duration: `${7 + ((i * 1.3) % 7)}s`,
  size: i % 3 === 0 ? 10 : i % 3 === 1 ? 14 : 8,
  opacity: 0.4 + ((i * 7) % 5) / 10,
}));

export default function Hero({ onOrderClick }: HeroProps) {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/5769376/pexels-photo-5769376.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1920"
          alt="Fresh chicken on a white background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/30" />
      </div>

      {/* Falling snow */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden" aria-hidden="true">
        {snowflakes.map((flake, i) => (
          <Snowflake
            key={i}
            className="absolute text-red-400/70 snowflake-drift"
            style={{
              left: flake.left,
              width: flake.size,
              height: flake.size,
              opacity: flake.opacity,
              animationDelay: flake.delay,
              animationDuration: flake.duration,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-red-50 border border-red-200 rounded-full px-4 py-1.5 mb-6 animate-[fadeIn_0.6s_ease-out] backdrop-blur-sm">
            <Snowflake className="w-4 h-4 text-red-500" />
            <span className="text-red-700 text-sm font-medium">Christmas Orders Now Open — Fresh Chicken Delivered for the Holidays</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-stone-900 leading-[1.1] mb-6 animate-[fadeIn_0.8s_ease-out]">
            A Christmas Feast
            <br />
            <span className="bg-gradient-to-r from-red-600 via-orange-500 to-amber-500 bg-clip-text text-transparent">
              Starts With Fresh Chicken
            </span>
          </h1>

          <p className="text-stone-600 text-lg sm:text-xl mb-8 max-w-lg leading-relaxed animate-[fadeIn_1s_ease-out]">
            Order fresh dressed chicken and farm eggs online this holiday season. Locally sourced, cleaned, and delivered fresh to your doorstep anywhere in Benin. Pay online or on delivery.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-[fadeIn_1.2s_ease-out]">
            <button
              onClick={onOrderClick}
              className="bg-red-600 hover:bg-red-500 text-white font-bold text-lg px-8 py-4 rounded-xl transition-all shadow-xl shadow-red-600/30 hover:shadow-red-600/50 hover:scale-105 flex items-center justify-center gap-2"
            >
              Order for Christmas
            </button>
            <a
              href="tel:+2347040835797"
              className="bg-green-600 hover:bg-green-500 text-white font-bold text-lg px-8 py-4 rounded-xl transition-all shadow-xl shadow-green-900/30 hover:scale-105 flex items-center justify-center gap-2"
            >
              Call to Order
            </a>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 sm:gap-6 max-w-lg animate-[fadeIn_1.4s_ease-out]">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto bg-white border border-stone-200 rounded-xl flex items-center justify-center mb-2 shadow-sm">
                <Truck className="w-6 h-6 text-red-500" />
              </div>
              <p className="text-stone-700 text-xs sm:text-sm font-medium">Fast Delivery</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto bg-white border border-stone-200 rounded-xl flex items-center justify-center mb-2 shadow-sm">
                <ShieldCheck className="w-6 h-6 text-red-500" />
              </div>
              <p className="text-stone-700 text-xs sm:text-sm font-medium">Secure Payment</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto bg-white border border-stone-200 rounded-xl flex items-center justify-center mb-2 shadow-sm">
                <Star className="w-6 h-6 text-red-500" />
              </div>
              <p className="text-stone-700 text-xs sm:text-sm font-medium">Premium Quality</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-stone-400 rounded-full flex items-start justify-center p-1.5">
          <div className="w-1 h-2 bg-red-500 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
