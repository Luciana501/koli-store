import { useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import { SellerLayout } from '@/components/layout/SellerLayout';
import { OrderStatusBadge } from '@/components/shared/OrderStatusBadge';
import { mockOrders } from '@/data/mockData';
import { formatCurrency, formatDateShort } from '@/utils/format';
import { OrderStatus } from '@/types';
import { toast } from 'sonner';

const nextStatuses: Record<OrderStatus, OrderStatus | null> = {
  pending: 'confirmed',
  confirmed: 'processing',
  processing: 'shipped',
  shipped: 'delivered',
  delivered: null,
  cancelled: null,
  refunded: null,
};

export default function OrderManagement() {
  const [search, setSearch] = useState('');
  const [orders, setOrders] = useState(mockOrders);

  const updateStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    toast.success(`Order ${orderId} updated to ${newStatus}`);
  };

  const filtered = orders.filter(o => !search || o.id.toLowerCase().includes(search.toLowerCase()));

  return (
    <SellerLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#562F00]">Orders</h2>
          <p className="text-[#A07850] text-sm">{orders.length} total orders</p>
        </div>
      </div>

      <div className="bg-[#FFF8E7] rounded-2xl p-4 shadow-[0_2px_12px_rgba(86,47,0,0.08)] mb-5">
        <div className="relative max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A07850]" />
          <input
            type="text"
            placeholder="Search orders..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-[#F0E4C8] bg-[#FFFDF1] text-[#562F00] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF9644]"
          />
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map(order => (
          <div key={order.id} className="bg-[#FFF8E7] rounded-2xl p-5 shadow-[0_2px_12px_rgba(86,47,0,0.08)]">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="font-bold text-[#562F00]">{order.id}</p>
                <p className="text-xs text-[#A07850]">{formatDateShort(order.createdAt)}</p>
              </div>
              <div className="flex items-center gap-3">
                <OrderStatusBadge status={order.status} />
                <OrderStatusBadge status={order.paymentStatus} />
              </div>
            </div>

            <div className="flex gap-3 mb-4">
              {order.items.slice(0, 3).map(item => (
                <div key={item.id} className="w-12 h-12 rounded-lg overflow-hidden bg-[#FFFDF1] flex-shrink-0">
                  <img src={item.snapshot.image} alt={item.snapshot.name} className="w-full h-full object-cover" />
                </div>
              ))}
              <div className="flex-1 min-w-0">
                <p className="text-sm text-[#562F00] font-medium line-clamp-1">
                  {order.items[0].snapshot.name}{order.items.length > 1 ? ` + ${order.items.length - 1} more` : ''}
                </p>
                <p className="text-xs text-[#A07850]">{order.shippingAddress.city}, {order.shippingAddress.state}</p>
              </div>
              <span className="font-bold text-[#FF9644] text-base">{formatCurrency(order.total)}</span>
            </div>

            {nextStatuses[order.status] && (
              <button
                onClick={() => updateStatus(order.id, nextStatuses[order.status]!)}
                className="w-full py-2 rounded-xl border-2 border-[#FF9644] text-[#FF9644] text-sm font-semibold hover:bg-[#FF9644] hover:text-[#562F00] transition-all capitalize"
              >
                Mark as {nextStatuses[order.status]}
              </button>
            )}
          </div>
        ))}
      </div>
    </SellerLayout>
  );
}
