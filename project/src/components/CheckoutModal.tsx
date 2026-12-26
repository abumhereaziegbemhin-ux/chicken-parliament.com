import { useState, useMemo } from 'react';
import { X, Loader2, CheckCircle2, CreditCard, ArrowLeft, MapPin, Truck, Clock } from 'lucide-react';
import { supabase, type CartItem } from '@/lib/supabase';
import { formatNaira } from '@/lib/format';
import { DELIVERY_ZONES } from '@/lib/deliveryZones';

type CheckoutModalProps = {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  totalPrice: number;
  onOrderComplete: (orderId: string) => void;
  onClearCart: () => void;
};

type Step = 'details' | 'payment' | 'processing' | 'success' | 'error';

export default function CheckoutModal({
  open,
  onClose,
  items,
  totalPrice,
  onOrderComplete,
  onClearCart,
}: CheckoutModalProps) {
  const [step, setStep] = useState<Step>('details');
  const [orderId, setOrderId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [form, setForm] = useState({
    customer_name: '',
    customer_phone: '',
    customer_address: '',
    delivery_zone_id: '',
    notes: '',
  });

  if (!open) return null;

  const selectedZone = useMemo(
    () => DELIVERY_ZONES.find((z) => z.id === form.delivery_zone_id) ?? null,
    [form.delivery_zone_id]
  );

  const deliveryFee = selectedZone?.fee ?? 0;
  const grandTotal = totalPrice + deliveryFee;

  const handleClose = () => {
    if (step === 'processing') return;
    onClose();
    if (step === 'success' || step === 'error') {
      setStep('details');
      setForm({ customer_name: '', customer_phone: '', customer_address: '', delivery_zone_id: '', notes: '' });
    }
  };

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handlePlaceOrder = async () => {
    setStep('processing');
    setErrorMsg('');

    try {
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          customer_name: form.customer_name,
          customer_phone: form.customer_phone,
          customer_address: form.customer_address,
          notes: form.notes || null,
          total_amount: grandTotal,
          delivery_zone: selectedZone?.name ?? null,
          delivery_fee: deliveryFee,
          status: 'pending',
          payment_status: 'pending',
        })
        .select()
        .single();

      if (orderError || !order) {
        throw new Error(orderError?.message || 'Failed to create order');
      }

      const orderItems = items.map((item) => ({
        order_id: order.id,
        menu_item_id: item.menu_item.id,
        menu_item_name: item.menu_item.name,
        quantity: item.quantity,
        unit_price: item.menu_item.price,
        subtotal: item.menu_item.price * item.quantity,
      }));

      const { error: itemsError } = await supabase.from('order_items').insert(orderItems);

      if (itemsError) {
        throw new Error('Failed to save order items');
      }

      setOrderId(order.id);
      setStep('success');
      onClearCart();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setStep('error');
    }
  };

  const handleSuccessClose = () => {
    if (orderId) onOrderComplete(orderId);
    handleClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-stone-900/70 backdrop-blur-sm" onClick={handleClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-[scaleIn_0.3s_ease-out]">
        {/* Header */}
        <div className="sticky top-0 bg-stone-900 px-6 py-4 flex items-center justify-between rounded-t-2xl z-10">
          <h2 className="text-white font-bold text-lg">
            {step === 'details' && 'Checkout'}
            {step === 'payment' && 'Payment'}
            {step === 'processing' && 'Processing...'}
            {step === 'success' && 'Order Confirmed'}
            {step === 'error' && 'Order Failed'}
          </h2>
          {step !== 'processing' && (
            <button onClick={handleClose} className="text-stone-400 hover:text-white transition-colors">
              <X className="w-6 h-6" />
            </button>
          )}
        </div>

        <div className="p-6">
          {/* Step: Details */}
          {step === 'details' && (
            <form onSubmit={handleDetailsSubmit} className="space-y-4">
              <div>
                <label className="block text-stone-700 font-medium text-sm mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.customer_name}
                  onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all"
                  placeholder="e.g. John Okafor"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-medium text-sm mb-1.5">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={form.customer_phone}
                  onChange={(e) => setForm({ ...form, customer_phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all"
                  placeholder="e.g. 08012345678"
                />
              </div>

              {/* Delivery zone selector */}
              <div>
                <label className="block text-stone-700 font-medium text-sm mb-1.5">
                  Delivery Zone *
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {DELIVERY_ZONES.map((zone) => {
                    const isSelected = form.delivery_zone_id === zone.id;
                    return (
                      <button
                        key={zone.id}
                        type="button"
                        onClick={() => setForm({ ...form, delivery_zone_id: zone.id })}
                        className={`text-left p-3 rounded-xl border-2 transition-all ${
                          isSelected
                            ? 'border-amber-500 bg-amber-50 shadow-md'
                            : 'border-stone-200 hover:border-stone-300 bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-2">
                            <MapPin
                              className={`w-4 h-4 ${isSelected ? 'text-amber-600' : 'text-stone-400'}`}
                            />
                            <span className={`font-bold text-sm ${isSelected ? 'text-amber-900' : 'text-stone-900'}`}>
                              {zone.name}
                            </span>
                          </div>
                          <span className={`font-black text-sm ${isSelected ? 'text-amber-700' : 'text-stone-700'}`}>
                            {formatNaira(zone.fee)}
                          </span>
                        </div>
                        <p className="text-stone-400 text-xs ml-6 mb-1">
                          {zone.areas.join(' • ')}
                        </p>
                        <div className="flex items-center gap-1.5 ml-6">
                          <Clock className="w-3 h-3 text-stone-400" />
                          <span className="text-stone-400 text-xs">Est. {zone.estimatedMinutes}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-stone-700 font-medium text-sm mb-1.5">
                  Delivery Address *
                </label>
                <textarea
                  required
                  value={form.customer_address}
                  onChange={(e) => setForm({ ...form, customer_address: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all resize-none"
                  placeholder="e.g. 15 Airport Road, Benin City, Edo State"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-medium text-sm mb-1.5">
                  Order Notes (optional)
                </label>
                <textarea
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  rows={2}
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all resize-none"
                  placeholder="Any special instructions? e.g. extra spicy, call on arrival..."
                />
              </div>

              {/* Order summary */}
              <div className="bg-stone-50 rounded-xl p-4 border border-stone-100">
                <h3 className="font-bold text-stone-900 text-sm mb-3">Order Summary</h3>
                <div className="space-y-2 mb-3">
                  {items.map((item) => (
                    <div key={item.menu_item.id} className="flex justify-between text-sm text-stone-600">
                      <span className="truncate pr-2">
                        {item.quantity}x {item.menu_item.name}
                      </span>
                      <span className="font-medium flex-shrink-0">
                        {formatNaira(item.menu_item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-stone-200 pt-3 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-stone-500">Subtotal</span>
                    <span className="font-medium text-stone-900">{formatNaira(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-stone-500 flex items-center gap-1">
                      <Truck className="w-3.5 h-3.5" />
                      Delivery {selectedZone && `(${selectedZone.name})`}
                    </span>
                    <span className="font-medium text-stone-900">
                      {selectedZone ? formatNaira(deliveryFee) : '—'}
                    </span>
                  </div>
                  <div className="flex justify-between pt-1">
                    <span className="font-bold text-stone-900">Total</span>
                    <span className="font-black text-amber-600 text-lg">{formatNaira(grandTotal)}</span>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={!form.delivery_zone_id}
                className="w-full bg-stone-900 hover:bg-stone-800 disabled:bg-stone-300 disabled:cursor-not-allowed text-white font-bold text-lg py-4 rounded-xl transition-all shadow-lg hover:scale-[1.02] disabled:hover:scale-100"
              >
                Continue to Payment
              </button>
              {!form.delivery_zone_id && (
                <p className="text-center text-stone-400 text-xs">
                  Please select a delivery zone to continue
                </p>
              )}
            </form>
          )}

          {/* Step: Payment */}
          {step === 'payment' && (
            <div className="space-y-5">
              <button
                onClick={() => setStep('details')}
                className="flex items-center gap-1.5 text-stone-500 hover:text-stone-700 transition-colors text-sm font-medium"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to details
              </button>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-stone-900" />
                  </div>
                  <div>
                    <p className="font-bold text-stone-900">Online Payment</p>
                    <p className="text-stone-500 text-sm">Pay securely with your card</p>
                  </div>
                </div>
                <p className="text-stone-600 text-sm leading-relaxed">
                  You will be charged <span className="font-bold text-stone-900">{formatNaira(grandTotal)}</span> for your order. Online payment will be available once our payment system is fully configured.
                </p>
              </div>

              {/* Delivery summary */}
              {selectedZone && (
                <div className="bg-stone-50 rounded-xl p-4 border border-stone-100">
                  <div className="flex items-center gap-2 mb-3">
                    <Truck className="w-4 h-4 text-amber-500" />
                    <h3 className="font-bold text-stone-900 text-sm">Delivery Details</h3>
                  </div>
                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between">
                      <span className="text-stone-500">Zone</span>
                      <span className="font-medium text-stone-900">{selectedZone.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-500">Est. delivery time</span>
                      <span className="font-medium text-stone-900">{selectedZone.estimatedMinutes}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-500">Delivery fee</span>
                      <span className="font-medium text-stone-900">{formatNaira(deliveryFee)}</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="bg-stone-50 border-2 border-dashed border-stone-300 rounded-xl p-4 text-center">
                <p className="text-stone-500 text-sm mb-3">
                  Online payment integration is being set up. You can still place your order now — we'll confirm payment when we call you.
                </p>
              </div>

              <button
                onClick={handlePlaceOrder}
                className="w-full bg-amber-500 hover:bg-amber-400 text-stone-900 font-bold text-lg py-4 rounded-xl transition-all shadow-lg hover:shadow-amber-500/30 hover:scale-[1.02]"
              >
                Place Order — {formatNaira(grandTotal)}
              </button>
            </div>
          )}

          {/* Step: Processing */}
          {step === 'processing' && (
            <div className="flex flex-col items-center justify-center py-12">
              <Loader2 className="w-12 h-12 text-amber-500 animate-spin mb-4" />
              <p className="text-stone-700 font-medium text-lg">Placing your order...</p>
              <p className="text-stone-400 text-sm mt-1">Please don't close this window</p>
            </div>
          )}

          {/* Step: Success */}
          {step === 'success' && (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4 animate-[scaleIn_0.4s_ease-out]">
                <CheckCircle2 className="w-12 h-12 text-green-600" />
              </div>
              <h3 className="text-2xl font-black text-stone-900 mb-2">Order Placed Successfully!</h3>
              <p className="text-stone-500 mb-1">Your order number is</p>
              <p className="text-amber-600 font-black text-xl mb-2">#{orderId?.slice(0, 8).toUpperCase()}</p>
              <p className="text-stone-600 text-sm max-w-sm mb-6">
                We'll call you on <span className="font-bold">{form.customer_phone}</span> to confirm your order and arrange delivery.
              </p>
              <div className="bg-stone-50 rounded-xl p-4 w-full mb-6 space-y-2">
                <div className="flex justify-between">
                  <span className="text-stone-500 text-sm">Subtotal</span>
                  <span className="font-medium text-stone-900">{formatNaira(totalPrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500 text-sm">Delivery Fee</span>
                  <span className="font-medium text-stone-900">{formatNaira(deliveryFee)}</span>
                </div>
                <div className="flex justify-between border-t border-stone-200 pt-2">
                  <span className="text-stone-500 text-sm">Total Amount</span>
                  <span className="font-bold text-stone-900">{formatNaira(grandTotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500 text-sm">Status</span>
                  <span className="font-bold text-amber-600">Pending Confirmation</span>
                </div>
              </div>
              <button
                onClick={handleSuccessClose}
                className="w-full bg-stone-900 hover:bg-stone-800 text-white font-bold py-4 rounded-xl transition-all"
              >
                Track My Order
              </button>
            </div>
          )}

          {/* Step: Error */}
          {step === 'error' && (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <X className="w-12 h-12 text-red-600" />
              </div>
              <h3 className="text-2xl font-black text-stone-900 mb-2">Order Failed</h3>
              <p className="text-stone-500 text-sm max-w-sm mb-6">{errorMsg}</p>
              <button
                onClick={() => setStep('payment')}
                className="w-full bg-stone-900 hover:bg-stone-800 text-white font-bold py-4 rounded-xl transition-all"
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
