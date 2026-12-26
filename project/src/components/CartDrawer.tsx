import { X, Plus, Minus, Trash2, ShoppingCart } from 'lucide-react';
import type { CartItem } from '@/lib/supabase';
import { formatNaira } from '@/lib/format';

type CartDrawerProps = {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  totalPrice: number;
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onRemove: (id: string) => void;
  onCheckout: () => void;
};

export default function CartDrawer({
  open,
  onClose,
  items,
  totalPrice,
  onIncrement,
  onDecrement,
  onRemove,
  onCheckout,
}: CartDrawerProps) {
  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm z-50 animate-[fadeIn_0.2s_ease-out]"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-stone-50 z-50 shadow-2xl transition-transform duration-300 flex flex-col ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-stone-900 border-b border-amber-500/20">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-amber-400" />
            <h2 className="text-white font-bold text-lg">Your Cart</h2>
            {items.length > 0 && (
              <span className="bg-amber-500 text-stone-900 text-xs font-bold rounded-full px-2 py-0.5">
                {items.reduce((s, i) => s + i.quantity, 0)}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-stone-400 hover:text-white transition-colors p-1"
            aria-label="Close cart"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-20 h-20 bg-stone-200 rounded-full flex items-center justify-center mb-4">
                <ShoppingCart className="w-10 h-10 text-stone-400" />
              </div>
              <p className="text-stone-500 font-medium text-lg mb-1">Your cart is empty</p>
              <p className="text-stone-400 text-sm">Add some delicious chicken to get started!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.menu_item.id}
                  className="flex gap-3 bg-white rounded-xl p-3 shadow-sm border border-stone-100"
                >
                  {item.menu_item.image_url && (
                    <img
                      src={item.menu_item.image_url}
                      alt={item.menu_item.name}
                      className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-stone-900 text-sm leading-tight mb-1 truncate">
                      {item.menu_item.name}
                    </h3>
                    <p className="text-amber-600 font-bold text-sm mb-2">
                      {formatNaira(item.menu_item.price)}
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2 bg-stone-100 rounded-lg p-1">
                        <button
                          onClick={() => onDecrement(item.menu_item.id)}
                          className="w-7 h-7 rounded-md bg-white hover:bg-stone-200 flex items-center justify-center transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5 text-stone-700" />
                        </button>
                        <span className="font-bold text-stone-900 text-sm w-6 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onIncrement(item.menu_item.id)}
                          className="w-7 h-7 rounded-md bg-white hover:bg-stone-200 flex items-center justify-center transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5 text-stone-700" />
                        </button>
                      </div>
                      <button
                        onClick={() => onRemove(item.menu_item.id)}
                        className="text-red-400 hover:text-red-600 transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="font-black text-stone-900 text-sm">
                      {formatNaira(item.menu_item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-stone-200 px-5 py-4 bg-white">
            <div className="flex items-center justify-between mb-4">
              <span className="text-stone-600 font-medium">Total</span>
              <span className="text-2xl font-black text-stone-900">
                {formatNaira(totalPrice)}
              </span>
            </div>
            <button
              onClick={onCheckout}
              className="w-full bg-amber-500 hover:bg-amber-400 text-stone-900 font-bold text-lg py-4 rounded-xl transition-all shadow-lg hover:shadow-amber-500/30 hover:scale-[1.02]"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}
