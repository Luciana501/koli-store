import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar, Legend
} from 'recharts';
import { Users, ShoppingBag, TrendingUp, Clock, CheckCircle, XCircle, ArrowUp } from 'lucide-react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { OrderStatusBadge } from '@/components/shared/OrderStatusBadge';
import { mockProducts, mockUsers } from '@/data/mockData';
import { formatCurrency } from '@/utils/format';
import { toast } from 'sonner';

const revenueData = [
  { month: 'Oct', revenue: 245000, orders: 312 },
  { month: 'Nov', revenue: 312000, orders: 445 },
  { month: 'Dec', revenue: 489000, orders: 678 },
  { month: 'Jan', revenue: 398000, orders: 523 },
  { month: 'Feb', revenue: 521000, orders: 712 },
  { month: 'Mar', revenue: 445000, orders: 634 },
];

const orderStatusData = [
  { name: 'Delivered', value: 445, color: '#4CAF50' },
  { name: 'Processing', value: 123, color: '#2196F3' },
  { name: 'Shipped', value: 89, color: '#9C27B0' },
  { name: 'Cancelled', value: 34, color: '#F44336' },
];

const pendingSellers = [
  { id: 'ps1', shopName: 'FashionPH Store', owner: 'Ana Reyes', date: '2024-03-10' },
  { id: 'ps2', shopName: 'TechMasters MNL', owner: 'Rico Tan', date: '2024-03-11' },
  { id: 'ps3', shopName: 'Handcraft PH', owner: 'Joy Santos', date: '2024-03-12' },
];

const pendingProducts = mockProducts.filter(p => p.status === 'pending').slice(0, 3);
// Add some for demo
const demoPendingProducts = [
  { ...mockProducts[0], status: 'pending' as const, id: 'pp1' },
  { ...mockProducts[3], status: 'pending' as const, id: 'pp2' },
];

export default function AdminDashboard() {
  const metrics = [
    { label: 'Total Users', value: '8,432', change: '+234 this month', icon: Users, color: '#FFCE99' },
    { label: 'Active Sellers', value: '342', change: '+12 this month', icon: ShoppingBag, color: '#FFCE99' },
    { label: 'GMV (Total)', value: formatCurrency(2410000), change: '+18.2% vs last month', icon: TrendingUp, color: '#FFCE99' },
    { label: 'Pending Approvals', value: '7', change: '3 sellers, 4 products', icon: Clock, color: '#FFCE99' },
  ];

  const recentActivity = [
    { text: 'New seller application from TechMasters MNL', time: '2 min ago', type: 'seller' },
    { text: 'Product "Wireless Headphones X" submitted for review', time: '15 min ago', type: 'product' },
    { text: 'Order ORD-2024-156 delivered successfully', time: '32 min ago', type: 'order' },
    { text: 'New user registered: pedro.garcia@email.com', time: '1 hr ago', type: 'user' },
    { text: 'Seller "GlowBeauty PH" reached 500 sales milestone', time: '2 hr ago', type: 'seller' },
  ];

  return (
    <AdminLayout>
      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {metrics.map(m => (
          <div key={m.label} className="bg-[#FFF8E7] rounded-2xl p-5 shadow-[0_2px_12px_rgba(86,47,0,0.08)]">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 rounded-xl" style={{ backgroundColor: m.color }}>
                <m.icon size={20} className="text-[#562F00]" />
              </div>
              <ArrowUp size={14} className="text-green-500" />
            </div>
            <p className="text-2xl font-bold text-[#562F00] mb-1">{m.value}</p>
            <p className="text-[#A07850] text-xs font-medium mb-0.5">{m.label}</p>
            <p className="text-[#A07850] text-xs">{m.change}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
        {/* Revenue Chart */}
        <div className="xl:col-span-2 bg-[#FFF8E7] rounded-2xl p-5 shadow-[0_2px_12px_rgba(86,47,0,0.08)]">
          <h2 className="font-semibold text-[#562F00] mb-5">Revenue Overview</h2>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="adminRevGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF9644" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#FF9644" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0E4C8" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#A07850' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#A07850' }} axisLine={false} tickLine={false} width={60}
                tickFormatter={v => `₱${(v / 1000).toFixed(0)}k`} />
              <Tooltip
                formatter={(v: number) => [formatCurrency(v), 'Revenue']}
                contentStyle={{ borderRadius: 12, border: '1px solid #F0E4C8', backgroundColor: '#FFF8E7' }}
              />
              <Area type="monotone" dataKey="revenue" stroke="#FF9644" strokeWidth={2} fill="url(#adminRevGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Order Status Donut */}
        <div className="bg-[#FFF8E7] rounded-2xl p-5 shadow-[0_2px_12px_rgba(86,47,0,0.08)]">
          <h2 className="font-semibold text-[#562F00] mb-4">Orders by Status</h2>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={orderStatusData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value">
                {orderStatusData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #F0E4C8' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {orderStatusData.map(d => (
              <div key={d.name} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                <span className="text-xs text-[#562F00]">{d.name}: {d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
        {/* Pending Sellers */}
        <div className="bg-[#FFF8E7] rounded-2xl p-5 shadow-[0_2px_12px_rgba(86,47,0,0.08)]">
          <h2 className="font-semibold text-[#562F00] mb-4">Pending Seller Approvals</h2>
          <div className="space-y-3">
            {pendingSellers.map(seller => (
              <div key={seller.id} className="flex items-center gap-3 p-3 rounded-xl bg-[#FFFDF1] border border-[#F0E4C8]">
                <div className="w-10 h-10 rounded-xl bg-[#FFCE99] flex items-center justify-center flex-shrink-0">
                  <span className="text-[#562F00] font-bold text-sm">{seller.shopName[0]}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-[#562F00] text-sm">{seller.shopName}</p>
                  <p className="text-[#A07850] text-xs">{seller.owner} · {seller.date}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => toast.success(`${seller.shopName} approved!`)} className="p-1.5 rounded-lg bg-green-100 text-green-600 hover:bg-green-200 transition-colors">
                    <CheckCircle size={16} />
                  </button>
                  <button onClick={() => toast.error(`${seller.shopName} rejected`)} className="p-1.5 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition-colors">
                    <XCircle size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Products */}
        <div className="bg-[#FFF8E7] rounded-2xl p-5 shadow-[0_2px_12px_rgba(86,47,0,0.08)]">
          <h2 className="font-semibold text-[#562F00] mb-4">Product Review Queue</h2>
          <div className="space-y-3">
            {demoPendingProducts.map(product => (
              <div key={product.id} className="flex items-center gap-3 p-3 rounded-xl bg-[#FFFDF1] border border-[#F0E4C8]">
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#FFF8E7] flex-shrink-0">
                  <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-[#562F00] text-sm line-clamp-1">{product.name}</p>
                  <p className="text-[#A07850] text-xs">{product.sellerName}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => toast.success(`Product approved!`)} className="p-1.5 rounded-lg bg-green-100 text-green-600 hover:bg-green-200 transition-colors">
                    <CheckCircle size={16} />
                  </button>
                  <button onClick={() => toast.error(`Product rejected`)} className="p-1.5 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition-colors">
                    <XCircle size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Activity Feed */}
      <div className="bg-[#FFF8E7] rounded-2xl p-5 shadow-[0_2px_12px_rgba(86,47,0,0.08)]">
        <h2 className="font-semibold text-[#562F00] mb-4">Recent Activity</h2>
        <div className="space-y-4">
          {recentActivity.map((activity, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-[#FF9644] mt-2 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-[#562F00] text-sm">{activity.text}</p>
                <p className="text-[#A07850] text-xs mt-0.5">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
