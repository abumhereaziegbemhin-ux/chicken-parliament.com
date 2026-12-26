import { useEffect, useState } from 'react';
import { supabase, type Order, type OrderItem } from '@/lib/supabase';
import { formatNaira } from '@/lib/format';
import { X, Package, Phone, MapPin, Clock, CheckCircle2, Truck, ChefHat, PackageCheck, Navigation } from 'lucide-react';

type OrderTrackerProps = {
  orderId: string | null;
  onClose: () => void;
};

const statusSteps = [
  { key: 'pending', label: 'Order Placed', icon: Package, description: 'We received your order' },
  { key: 'confirmed', label: 'Confirmed', icon: CheckCircle2, description: 'Order confirmed by our team' },
  { key: 'preparing', label: 'Preparing', icon: ChefHat, description: 'Your chicken is being cooked' },
  { key: 'out_for_delivery', label: 'On The Way', icon: Truck, description: 'Out for delivery' },
  { key: 'delivered', label: 'Delivered', icon: PackageCheck, description: 'Enjoy your meal!' },
];

export default function OrderTracker({ orderId, onClose }: OrderTrackerProps) {
  const [order, setOrder] = useState<Order | null>(null);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!orderId) return;
    setLoading(true);
    async function fetchOrder() {
      const [{ data: orderData, error: orderErr }, { data: itemsData }] = await Promise.all([
        supabase.from('orders').select('*').eq('id', orderId).maybeSingle(),
        supabase.from('order_items').select('*').eq('order_id', orderId),
      ]);

      if (orderErr || !orderData) {
        setError(true);
        setLoading(false);
        return;
      }
      setOrder(orderData);
      setOrderItems(itemsData || []);
      setLoading(false);
    }
    fetchOrder();
  }, [orderId]);

  if (!orderId) return null;

  const currentStepIndex = order
    ? statusSteps.findIndex((s) => s.key === order.status)
    : 0;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-stone-900/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-[scaleIn_0.3s_ease-out]">
        {/* Header */}
        <div className="sticky top-0 bg-stone-900 px-6 py-4 flex items-center justify-between rounded-t-2xl z-10">
          <h2 className="text-white font-bold text-lg">Track Your Order</h2>
          <button onClick={onClose} className="text-stone-400 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          {loading && (
            <div className="flex items-center justify-center py-12">
              <div className="w-8 h-8 border-3 border-amber-500 border-t-transparent rounded-full animate-spin" />
            </div>
          )}

          {error && (
            <div className="text-center py-8">
              <p className="text-red-500 font-medium">Could not find this order.</p>
            </div>
          )}

          {order && !loading && (
            <>
              {/* Order ID */}
              <div className="text-center mb-6">
                <p className="text-stone-400 text-sm">Order Number</p>
                <p className="text-2xl font-black text-amber-600">
                  #{order.id.slice(0, 8).toUpperCase()}
                </p>
                <p className="text-stone-400 text-xs mt-1">
                  Placed on {new Date(order.created_at).toLocaleDateString('en-NG', {
                    day: 'numeric', month: 'short', year: 'numeric',
                    hour: '2-digit', minute: '2-digit',
                  })}
                </p>
              </div>

              {/* Status timeline */}
              <div className="mb-8">
                {statusSteps.map((step, index) => {
                  const isComplete = index <= currentStepIndex;
                  const isCurrent = index === currentStepIndex;
                  return (
                    <div key={step.key} className="flex gap-4">
                      {/* Icon + line */}
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                            isComplete
                              ? 'bg-amber-500 text-stone-900'
                              : 'bg-stone-100 text-stone-400'
                          } ${isCurrent ? 'ring-4 ring-amber-500/20 scale-110' : ''}`}
                        >
                          <step.icon className="w-5 h-5" />
                        </div>
                        {index < statusSteps.length - 1 && (
                          <div
                            className={`w-0.5 h-8 ${index < currentStepIndex ? 'bg-amber-500' : 'bg-stone-200'}`}
                          />
                        )}
                      </div>

                      {/* Text */}
                      <div className="pt-1.5 pb-6">
                        <p
                          className={`font-bold text-sm ${
                            isComplete ? 'text-stone-900' : 'text-stone-400'
                          }`}
                        >
                          {step.label}
                        </p>
                        <p className="text-stone-400 text-xs">{step.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Order details */}
              <div className="bg-stone-50 rounded-xl p-4 mb-4 space-y-2">
                <h3 className="font-bold text-stone-900 text-sm mb-3">Order Details</h3>
                {orderItems.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-stone-600">
                      {item.quantity}x {item.menu_item_name}
                    </span>
                    <span className="font-medium text-stone-900">
                      {formatNaira(item.subtotal)}
                    </span>
                  </div>
                ))}
                <div className="border-t border-stone-200 pt-2 space-y-1.5">
                  <div className="flex justify-between text-sm">
                    <span className="text-stone-500">Subtotal</span>
                    <span className="font-medium text-stone-900">
                      {formatNaira(order.total_amount - order.delivery_fee)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-stone-500 flex items-center gap-1">
                      <Truck className="w-3.5 h-3.5" />
                      Delivery {order.delivery_zone ? `(${order.delivery_zone})` : ''}
                    </span>
                    <span className="font-medium text-stone-900">
                      {formatNaira(order.delivery_fee)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-1">
                    <span className="font-bold text-stone-900">Total</span>
                    <span className="font-black text-amber-600">{formatNaira(order.total_amount)}</span>
                  </div>
                </div>
              </div>

              {/* Delivery info */}
              <div className="space-y-2 text-sm">
                {order.delivery_zone && (
                  <div className="flex items-start gap-2 text-stone-600">
                    <Navigation className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                    <span>Delivery Zone: <span className="font-medium text-stone-900">{order.delivery_zone}</span></span>
                  </div>
                )}
                <div className="flex items-start gap-2 text-stone-600">
                  <Phone className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                  <span>{order.customer_phone}</span>
                </div>
                <div className="flex items-start gap-2 text-stone-600">
                  <MapPin className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                  <span>{order.customer_address}</span>
                </div>
                <div className="flex items-start gap-2 text-stone-600">
                  <Clock className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                  <span className="capitalize">Status: {order.status.replace(/_/g, ' ')}</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
