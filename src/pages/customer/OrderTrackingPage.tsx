import { useParams, Link } from 'react-router-dom';
import { Package, Truck, CheckCircle, Clock, XCircle, ChevronLeft, MapPin, CreditCard } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { OrderStatusBadge } from '@/components/shared/OrderStatusBadge';
import { mockOrders } from '@/data/mockData';
import { formatCurrency, formatDate } from '@/utils/format';
import { OrderStatus } from '@/types';

const statusSteps: { status: OrderStatus; label: string; icon: React.ReactNode }[] = [
  { status: 'pending', label: 'Order Placed', icon: <Clock size={18} /> },
  { status: 'confirmed', label: 'Confirmed', icon: <CheckCircle size={18} /> },
  { status: 'processing', label: 'Processing', icon: <Package size={18} /> },
  { status: 'shipped', label: 'Shipped', icon: <Truck size={18} /> },
  { status: 'delivered', label: 'Delivered', icon: <CheckCircle size={18} /> },
];

const statusOrder: OrderStatus[] = ['pending', 'confirmed', 'processing', 'shipped', 'delivered'];

export default function OrderTrackingPage() {
  const { id } = useParams<{ id: string }>();
  const order = mockOrders.find(o => o.id === id) || mockOrders[0];
  
  const currentStepIdx = statusOrder.indexOf(order.status as OrderStatus);

  return (
    <div className="min-h-screen bg-[#FFFDF1]">
      <Navbar />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <Link to="/orders" className="inline-flex items-center gap-2 text-[#A07850] hover:text-[#562F00] transition-colors mb-6">
          <ChevronLeft size={18} /> Back to Orders
        </Link>

        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="font-display text-2xl font-bold text-[#562F00]">{order.id}</h1>
            <p className="text-[#A07850] text-sm">{formatDate(order.createdAt)}</p>
          </div>
          <OrderStatusBadge status={order.status} />
        </div>

        {/* Tracking Timeline */}
        {order.status !== 'cancelled' && order.status !== 'refunded' && (
          <div className="bg-[#FFF8E7] rounded-2xl p-6 shadow-[0_2px_12px_rgba(86,47,0,0.08)] mb-6">
            <h2 className="font-semibold text-[#562F00] mb-6">Order Tracking</h2>
            <div className="relative">
              <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-[#F0E4C8]" />
              <div className="space-y-6">
                {statusSteps.map((step, i) => {
                  const isCompleted = i <= currentStepIdx;
                  const isCurrent = i === currentStepIdx;
                  return (
                    <div key={step.status} className="relative flex items-start gap-4 pl-2">
                      <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                        isCompleted
                          ? 'bg-[#FF9644] text-[#562F00]'
                          : 'bg-[#F0E4C8] text-[#A07850]'
                      } ${isCurrent ? 'ring-4 ring-[#FFCE99]' : ''}`}>
                        {step.icon}
                      </div>
                      <div className="pt-1">
                        <p className={`font-medium text-sm ${isCompleted ? 'text-[#562F00]' : 'text-[#A07850]'}`}>
                          {step.label}
                        </p>
                        {isCurrent && (
                          <p className="text-xs text-[#FF9644] font-medium mt-0.5">Current Status</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {order.status === 'cancelled' && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-5 mb-6 flex items-center gap-3">
            <XCircle size={24} className="text-red-500 flex-shrink-0" />
            <div>
              <p className="font-semibold text-red-700">Order Cancelled</p>
              <p className="text-sm text-red-500">This order has been cancelled.</p>
            </div>
          </div>
        )}

        {/* Order Items */}
        <div className="bg-[#FFF8E7] rounded-2xl p-5 shadow-[0_2px_12px_rgba(86,47,0,0.08)] mb-6">
          <h2 className="font-semibold text-[#562F00] mb-4">Items</h2>
          <div className="space-y-4">
            {order.items.map(item => (
              <div key={item.id} className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#FFFDF1] flex-shrink-0">
                  <img src={item.snapshot.image} alt={item.snapshot.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[#562F00] font-medium text-sm line-clamp-2">{item.snapshot.name}</p>
                  <p className="text-[#A07850] text-xs">{item.sellerName} · Qty: {item.quantity}</p>
                </div>
                <span className="font-bold text-[#FF9644]">{formatCurrency(item.subtotal)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Order Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="bg-[#FFF8E7] rounded-2xl p-5 shadow-[0_2px_12px_rgba(86,47,0,0.08)]">
            <div className="flex items-center gap-2 mb-3">
              <MapPin size={16} className="text-[#FF9644]" />
              <h3 className="font-semibold text-[#562F00] text-sm">Shipping Address</h3>
            </div>
            <p className="text-[#562F00] text-sm font-medium">{order.shippingAddress.name}</p>
            <p className="text-[#A07850] text-xs">{order.shippingAddress.phone}</p>
            <p className="text-[#A07850] text-xs mt-1">
              {order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.state}
            </p>
          </div>

          <div className="bg-[#FFF8E7] rounded-2xl p-5 shadow-[0_2px_12px_rgba(86,47,0,0.08)]">
            <div className="flex items-center gap-2 mb-3">
              <CreditCard size={16} className="text-[#FF9644]" />
              <h3 className="font-semibold text-[#562F00] text-sm">Payment</h3>
            </div>
            <p className="text-[#562F00] text-sm font-medium">{order.paymentMethod}</p>
            <OrderStatusBadge status={order.paymentStatus} />
          </div>
        </div>

        {/* Price Summary */}
        <div className="bg-[#FFF8E7] rounded-2xl p-5 shadow-[0_2px_12px_rgba(86,47,0,0.08)]">
          <h3 className="font-semibold text-[#562F00] mb-4">Price Summary</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#A07850]">Subtotal</span>
              <span className="text-[#562F00]">{formatCurrency(order.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#A07850]">Shipping</span>
              <span className="text-[#562F00]">{order.shippingFee === 0 ? 'FREE' : formatCurrency(order.shippingFee)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between">
                <span className="text-green-600">Discount</span>
                <span className="text-green-600">-{formatCurrency(order.discount)}</span>
              </div>
            )}
            <div className="flex justify-between font-bold text-base pt-3 border-t border-[#F0E4C8]">
              <span className="text-[#562F00]">Total</span>
              <span className="text-[#FF9644]">{formatCurrency(order.total)}</span>
            </div>
          </div>
        </div>

        {order.status === 'pending' && (
          <button className="mt-4 w-full py-3 rounded-xl border-2 border-red-300 text-red-600 font-semibold hover:bg-red-50 transition-all">
            Cancel Order
          </button>
        )}
      </div>

      <Footer />
    </div>
  );
}
