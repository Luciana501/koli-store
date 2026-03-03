import { Link } from 'react-router-dom';
import { Package, ChevronRight } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { OrderStatusBadge } from '@/components/shared/OrderStatusBadge';
import { mockOrders } from '@/data/mockData';
import { formatCurrency, formatDate } from '@/utils/format';

export default function OrderHistoryPage() {
  return (
    <div className="min-h-screen bg-[#FFFDF1]">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-[#562F00]">My Orders</h1>
          <p className="text-[#A07850] mt-1">{mockOrders.length} orders total</p>
        </div>

        {mockOrders.length === 0 ? (
          <div className="text-center py-20">
            <Package size={64} className="mx-auto text-[#FFCE99] mb-4" />
            <p className="font-display text-2xl text-[#562F00] mb-2">No orders yet</p>
            <p className="text-[#A07850] mb-6">Start shopping and your orders will appear here.</p>
            <Link to="/" className="px-6 py-3 rounded-xl bg-[#FF9644] text-[#562F00] font-semibold hover:bg-[#E07A28] transition-all">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {mockOrders.map(order => (
              <Link
                key={order.id}
                to={`/orders/${order.id}`}
                className="block bg-[#FFF8E7] rounded-2xl p-5 shadow-[0_2px_12px_rgba(86,47,0,0.08)] hover:shadow-[0_8px_32px_rgba(86,47,0,0.14)] hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="font-semibold text-[#562F00]">{order.id}</p>
                    <p className="text-xs text-[#A07850]">{formatDate(order.createdAt)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <OrderStatusBadge status={order.status} />
                    <ChevronRight size={16} className="text-[#A07850]" />
                  </div>
                </div>

                <div className="flex items-center gap-3 mb-4">
                  {order.items.slice(0, 3).map(item => (
                    <div key={item.id} className="w-12 h-12 rounded-lg overflow-hidden bg-[#FFFDF1] flex-shrink-0">
                      <img src={item.snapshot.image} alt={item.snapshot.name} className="w-full h-full object-cover" />
                    </div>
                  ))}
                  {order.items.length > 3 && (
                    <div className="w-12 h-12 rounded-lg bg-[#FFCE99] flex items-center justify-center flex-shrink-0">
                      <span className="text-[#562F00] text-xs font-bold">+{order.items.length - 3}</span>
                    </div>
                  )}
                  <div className="ml-2">
                    <p className="text-sm text-[#562F00] font-medium line-clamp-1">
                      {order.items[0]?.snapshot.name}
                      {order.items.length > 1 && ` + ${order.items.length - 1} more`}
                    </p>
                    <p className="text-xs text-[#A07850]">{order.items.length} item{order.items.length !== 1 ? 's' : ''}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#F0E4C8]">
                  <div className="flex items-center gap-3">
                    <OrderStatusBadge status={order.paymentStatus} />
                    <span className="text-xs text-[#A07850]">{order.paymentMethod}</span>
                  </div>
                  <span className="font-bold text-[#FF9644] text-lg">{formatCurrency(order.total)}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
