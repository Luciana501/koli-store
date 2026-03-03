import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from 'recharts';
import { TrendingUp, ShoppingBag, Package, Star, ArrowUp, ArrowDown } from 'lucide-react';
import { SellerLayout } from '@/components/layout/SellerLayout';
import { OrderStatusBadge } from '@/components/shared/OrderStatusBadge';
import { mockOrders, mockProducts } from '@/data/mockData';
import { formatCurrency, formatDateShort } from '@/utils/format';

const revenueData = [
  { date: 'Feb 10', revenue: 12400, orders: 8 },
  { date: 'Feb 11', revenue: 15200, orders: 12 },
  { date: 'Feb 12', revenue: 9800, orders: 7 },
  { date: 'Feb 13', revenue: 22100, orders: 15 },
  { date: 'Feb 14', revenue: 18900, orders: 14 },
  { date: 'Feb 15', revenue: 25300, orders: 19 },
  { date: 'Feb 16', revenue: 31000, orders: 22 },
];

const kpiCards = [
  { label: 'Total Revenue', value: formatCurrency(134450), change: '+12.5%', up: true, icon: TrendingUp },
  { label: 'Orders Today', value: '22', change: '+3 vs yesterday', up: true, icon: ShoppingBag },
  { label: 'Active Products', value: '34', change: '+2 new', up: true, icon: Package },
  { label: 'Avg Rating', value: '4.8', change: '±0.1', up: false, icon: Star },
];

export default function SellerDashboard() {
  const recentOrders = mockOrders.slice(0, 3);
  const topProducts = mockProducts.filter(p => p.sellerId === 's2').slice(0, 5);

  return (
    <SellerLayout>
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {kpiCards.map(card => (
          <div key={card.label} className="bg-[#FFF8E7] rounded-2xl p-5 shadow-[0_2px_12px_rgba(86,47,0,0.08)]">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 rounded-xl bg-[#FFCE99]">
                <card.icon size={20} className="text-[#562F00]" />
              </div>
              <span className={`flex items-center gap-1 text-xs font-medium ${card.up ? 'text-green-600' : 'text-[#A07850]'}`}>
                {card.up ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                {card.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-[#562F00] mb-1">{card.value}</p>
            <p className="text-[#A07850] text-sm">{card.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
        {/* Revenue Chart */}
        <div className="xl:col-span-2 bg-[#FFF8E7] rounded-2xl p-5 shadow-[0_2px_12px_rgba(86,47,0,0.08)]">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-semibold text-[#562F00]">Revenue Overview</h2>
            <div className="flex gap-1">
              {['7D', '30D', '90D'].map(t => (
                <button key={t} className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${t === '7D' ? 'bg-[#FF9644] text-[#562F00]' : 'text-[#A07850] hover:bg-[#FFCE99]'}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF9644" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#FF9644" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0E4C8" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#A07850' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#A07850' }} axisLine={false} tickLine={false} width={50}
                tickFormatter={v => `₱${(v / 1000).toFixed(0)}k`} />
              <Tooltip
                formatter={(v: number) => [formatCurrency(v), 'Revenue']}
                contentStyle={{ borderRadius: 12, border: '1px solid #F0E4C8', backgroundColor: '#FFF8E7' }}
              />
              <Area type="monotone" dataKey="revenue" stroke="#FF9644" strokeWidth={2} fill="url(#revenueGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Top Products */}
        <div className="bg-[#FFF8E7] rounded-2xl p-5 shadow-[0_2px_12px_rgba(86,47,0,0.08)]">
          <h2 className="font-semibold text-[#562F00] mb-4">Top Products</h2>
          <div className="space-y-3">
            {topProducts.map((p, i) => (
              <div key={p.id} className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-[#FFCE99] text-[#562F00] text-xs font-bold flex items-center justify-center flex-shrink-0">
                  {i + 1}
                </span>
                <div className="w-10 h-10 rounded-lg overflow-hidden bg-[#FFFDF1] flex-shrink-0">
                  <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[#562F00] text-xs font-medium line-clamp-1">{p.name}</p>
                  <p className="text-[#A07850] text-xs">{p.reviewCount} sold</p>
                </div>
                <span className="text-xs font-bold text-[#FF9644]">{formatCurrency(p.price * p.reviewCount)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-[#FFF8E7] rounded-2xl p-5 shadow-[0_2px_12px_rgba(86,47,0,0.08)]">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-[#562F00]">Recent Orders</h2>
          <a href="/seller/orders" className="text-sm text-[#FF9644] hover:underline">View all</a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#F0E4C8]">
                {['Order ID', 'Items', 'Date', 'Total', 'Status', 'Payment'].map(h => (
                  <th key={h} className="text-left py-3 px-2 text-[#A07850] font-medium text-xs">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentOrders.map(order => (
                <tr key={order.id} className="border-b border-[#F0E4C8] hover:bg-[#FFFDF1] transition-colors">
                  <td className="py-3 px-2 font-medium text-[#562F00]">{order.id}</td>
                  <td className="py-3 px-2 text-[#A07850]">{order.items.length} item{order.items.length !== 1 ? 's' : ''}</td>
                  <td className="py-3 px-2 text-[#A07850]">{formatDateShort(order.createdAt)}</td>
                  <td className="py-3 px-2 font-bold text-[#FF9644]">{formatCurrency(order.total)}</td>
                  <td className="py-3 px-2"><OrderStatusBadge status={order.status} /></td>
                  <td className="py-3 px-2"><OrderStatusBadge status={order.paymentStatus} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </SellerLayout>
  );
}
