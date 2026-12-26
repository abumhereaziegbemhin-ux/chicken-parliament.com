import { Flame, Heart, Users, Award } from 'lucide-react';

export default function About() {
  const stats = [
    { icon: Users, value: '5,000+', label: 'Happy Customers' },
    { icon: Flame, value: '20+', label: 'Menu Items' },
    { icon: Award, value: '100%', label: 'Fresh Daily' },
    { icon: Heart, value: '4.9', label: 'Customer Rating' },
  ];

  return (
    <section id="about" className="py-20 bg-stone-900 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Christmas banner */}
        <div className="relative rounded-3xl overflow-hidden mb-14 shadow-2xl">
          <img
            src="https://images.pexels.com/photos/6210764/pexels-photo-6210764.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt="Christmas roast chicken with lemon and pomegranate"
            className="w-full h-56 sm:h-72 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-red-950/90 via-red-950/60 to-transparent flex items-center">
            <div className="px-6 sm:px-10 max-w-md">
              <span className="text-amber-300 font-bold text-sm uppercase tracking-widest block mb-2">Holiday Special</span>
              <p className="text-white text-xl sm:text-2xl font-black leading-snug">
                Make this Christmas table one to remember — order your fresh chicken today.
              </p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <span className="text-amber-400 font-bold text-sm uppercase tracking-widest">About Us</span>
            <h2 className="text-4xl sm:text-5xl font-black text-white mt-2 mb-6">
              Benin's Premier Fresh Chicken & Eggs Supplier
            </h2>
            <p className="text-stone-300 text-lg leading-relaxed mb-6">
              At Chicken Parliament, we source the freshest dressed chicken and farm eggs from local poultry farms in Benin. Every chicken is cleaned, dressed, and ready to cook.
            </p>
            <p className="text-stone-400 leading-relaxed mb-8">
              From whole dressed chickens to premium breast fillets, drumsticks, and fresh farm eggs by the crate — all delivered fresh to your door. Order online and pay on delivery or online.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="w-12 h-12 mx-auto bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-center justify-center mb-2">
                    <stat.icon className="w-6 h-6 text-amber-400" />
                  </div>
                  <p className="text-2xl font-black text-white">{stat.value}</p>
                  <p className="text-stone-400 text-xs">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Image collage */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img
                src="https://images.pexels.com/photos/6210898/pexels-photo-6210898.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Roast chicken on a Christmas table"
                className="w-full h-48 object-cover rounded-2xl shadow-xl"
              />
              <img
                src="https://images.pexels.com/photos/38912506/pexels-photo-38912506.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Fresh eggs"
                className="w-full h-64 object-cover rounded-2xl shadow-xl"
              />
            </div>
            <div className="space-y-4 mt-8">
              <img
                src="https://images.pexels.com/photos/8251004/pexels-photo-8251004.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Chicken breast"
                className="w-full h-64 object-cover rounded-2xl shadow-xl"
              />
              <img
                src="https://images.pexels.com/photos/5727981/pexels-photo-5727981.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Festive Christmas dinner table with a decorated tree"
                className="w-full h-48 object-cover rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
