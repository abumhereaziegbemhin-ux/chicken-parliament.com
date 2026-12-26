import { Phone, MapPin, Clock, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-amber-600 font-bold text-sm uppercase tracking-widest">Contact Us</span>
          <h2 className="text-4xl sm:text-5xl font-black text-stone-900 mt-2 mb-4">
            Get In Touch
          </h2>
          <p className="text-stone-500 text-lg max-w-2xl mx-auto">
            Have questions or want to place an order by phone? We're here to help.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {/* Phone */}
          <a
            href="tel:+2347040835797"
            className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-2xl transition-all border border-stone-100 text-center"
          >
            <div className="w-14 h-14 mx-auto bg-amber-500/10 group-hover:bg-amber-500 rounded-xl flex items-center justify-center mb-4 transition-all">
              <Phone className="w-7 h-7 text-amber-500 group-hover:text-stone-900 transition-colors" />
            </div>
            <h3 className="font-bold text-stone-900 text-lg mb-1">Call Us</h3>
            <p className="text-stone-500 text-sm">+234 704 083 5797</p>
          </a>

          {/* Location */}
          <div className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-2xl transition-all border border-stone-100 text-center">
            <div className="w-14 h-14 mx-auto bg-amber-500/10 group-hover:bg-amber-500 rounded-xl flex items-center justify-center mb-4 transition-all">
              <MapPin className="w-7 h-7 text-amber-500 group-hover:text-stone-900 transition-colors" />
            </div>
            <h3 className="font-bold text-stone-900 text-lg mb-1">Visit Us</h3>
            <p className="text-stone-500 text-sm">Benin, Nigeria</p>
          </div>

          {/* Hours */}
          <div className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-2xl transition-all border border-stone-100 text-center">
            <div className="w-14 h-14 mx-auto bg-amber-500/10 group-hover:bg-amber-500 rounded-xl flex items-center justify-center mb-4 transition-all">
              <Clock className="w-7 h-7 text-amber-500 group-hover:text-stone-900 transition-colors" />
            </div>
            <h3 className="font-bold text-stone-900 text-lg mb-1">Opening Hours</h3>
            <p className="text-stone-500 text-sm">Mon - Sun: 8:00 AM - 10:00 PM</p>
          </div>
        </div>

        {/* WhatsApp CTA */}
        <div className="text-center mt-10">
          <a
            href={`https://wa.me/2347040835797?text=Hello%20Chicken%20Parliament%2C%20I'd%20like%20to%20place%20an%20order`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold px-8 py-4 rounded-xl transition-all shadow-lg hover:shadow-green-500/30 hover:scale-105"
          >
            <MessageCircle className="w-5 h-5" />
            Order on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
