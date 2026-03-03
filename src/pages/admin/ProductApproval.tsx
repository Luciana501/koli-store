import { useState } from 'react';
import { CheckCircle, XCircle, Eye } from 'lucide-react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { OrderStatusBadge } from '@/components/shared/OrderStatusBadge';
import { mockProducts } from '@/data/mockData';
import { formatCurrency } from '@/utils/format';
import { toast } from 'sonner';

// Create demo pending products
const demoProducts = mockProducts.map((p, i) => ({
  ...p,
  status: i % 3 === 0 ? 'pending' as const : p.status,
}));

export default function ProductApproval() {
  const [products, setProducts] = useState(demoProducts);
  const [filterStatus, setFilterStatus] = useState('pending');

  const filtered = filterStatus === 'all' ? products : products.filter(p => p.status === filterStatus);

  const approve = (id: string) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, status: 'active' as const } : p));
    toast.success('Product approved and is now live!');
  };

  const reject = (id: string) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, status: 'rejected' as const } : p));
    toast.error('Product rejected. Seller has been notified.');
  };

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#562F00]">Product Approval</h2>
          <p className="text-[#A07850] text-sm">
            {products.filter(p => p.status === 'pending').length} pending review
          </p>
        </div>
        <select
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-[#F0E4C8] bg-[#FFF8E7] text-[#562F00] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF9644]"
        >
          <option value="pending">Pending Review</option>
          <option value="active">Active</option>
          <option value="rejected">Rejected</option>
          <option value="all">All Products</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(product => (
          <div key={product.id} className="bg-[#FFF8E7] rounded-2xl shadow-[0_2px_12px_rgba(86,47,0,0.08)] overflow-hidden">
            <div className="aspect-video overflow-hidden bg-[#FFFDF1]">
              <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-[#562F00] text-sm line-clamp-2 flex-1 mr-2">{product.name}</h3>
                <OrderStatusBadge status={product.status} />
              </div>
              <p className="text-[#A07850] text-xs mb-2">{product.sellerName} · {product.categoryName}</p>
              <p className="font-bold text-[#FF9644] mb-3">{formatCurrency(product.price)}</p>
              <p className="text-[#A07850] text-xs line-clamp-2 mb-4">{product.description}</p>

              {product.status === 'pending' && (
                <div className="flex gap-2">
                  <button
                    onClick={() => approve(product.id)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-green-100 text-green-700 text-sm font-semibold hover:bg-green-200 transition-colors"
                  >
                    <CheckCircle size={15} /> Approve
                  </button>
                  <button
                    onClick={() => reject(product.id)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-red-100 text-red-600 text-sm font-semibold hover:bg-red-200 transition-colors"
                  >
                    <XCircle size={15} /> Reject
                  </button>
                </div>
              )}
              {product.status !== 'pending' && (
                <div className="flex items-center justify-center py-2">
                  <span className="text-xs text-[#A07850]">
                    {product.status === 'active' ? '✓ Approved and live' : '✗ Rejected'}
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <CheckCircle size={48} className="mx-auto text-[#FFCE99] mb-4" />
          <p className="font-display text-xl text-[#562F00]">All caught up!</p>
          <p className="text-[#A07850] mt-1">No products pending review.</p>
        </div>
      )}
    </AdminLayout>
  );
}
