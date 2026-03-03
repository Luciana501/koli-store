import { useState } from 'react';
import { Plus, Search, Filter, Edit, Trash2, Eye, X, Upload, ChevronDown } from 'lucide-react';
import { SellerLayout } from '@/components/layout/SellerLayout';
import { OrderStatusBadge } from '@/components/shared/OrderStatusBadge';
import { mockProducts } from '@/data/mockData';
import { formatCurrency } from '@/utils/format';
import { Product } from '@/types';
import { toast } from 'sonner';

export default function ProductManagement() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [slideOverOpen, setSlideOverOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [products, setProducts] = useState(mockProducts.filter(p => p.sellerId === 's2'));

  const filtered = products.filter(p => {
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || p.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setSlideOverOpen(true);
  };

  const handleDelete = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    toast.success('Product deleted');
  };

  const handleSave = () => {
    toast.success(editingProduct ? 'Product updated!' : 'Product added!');
    setSlideOverOpen(false);
    setEditingProduct(null);
  };

  return (
    <SellerLayout>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#562F00]">Products</h2>
          <p className="text-[#A07850] text-sm">{products.length} total products</p>
        </div>
        <button
          onClick={() => { setEditingProduct(null); setSlideOverOpen(true); }}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF9644] text-[#562F00] font-semibold hover:bg-[#E07A28] transition-all text-sm"
        >
          <Plus size={18} /> Add Product
        </button>
      </div>

      {/* Filters */}
      <div className="bg-[#FFF8E7] rounded-2xl p-4 shadow-[0_2px_12px_rgba(86,47,0,0.08)] mb-5">
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-48">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A07850]" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-[#F0E4C8] bg-[#FFFDF1] text-[#562F00] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF9644]"
            />
          </div>
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-[#F0E4C8] bg-[#FFFDF1] text-[#562F00] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF9644]"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="draft">Draft</option>
            <option value="pending">Pending Review</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-[#FFF8E7] rounded-2xl shadow-[0_2px_12px_rgba(86,47,0,0.08)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-[#F0E4C8]">
              <tr>
                {['Product', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left py-4 px-4 text-[#A07850] font-semibold text-xs uppercase tracking-wide">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(product => (
                <tr key={product.id} className="border-b border-[#F0E4C8] hover:bg-[#FFFDF1] transition-colors">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#FFFDF1] flex-shrink-0">
                        <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-[#562F00] line-clamp-1">{product.name}</p>
                        <p className="text-[#A07850] text-xs">⭐ {product.ratingAvg} ({product.reviewCount})</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-[#A07850]">{product.categoryName}</td>
                  <td className="py-4 px-4">
                    <span className="font-bold text-[#FF9644]">{formatCurrency(product.price)}</span>
                    {product.comparePrice && (
                      <span className="block text-[#A07850] text-xs line-through">{formatCurrency(product.comparePrice)}</span>
                    )}
                  </td>
                  <td className="py-4 px-4">
                    <span className={`font-medium ${product.stockQty <= 10 ? 'text-red-500' : 'text-[#562F00]'}`}>
                      {product.stockQty}
                    </span>
                  </td>
                  <td className="py-4 px-4"><OrderStatusBadge status={product.status} /></td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleEdit(product)} className="p-1.5 rounded-lg text-[#A07850] hover:bg-[#FFCE99] hover:text-[#562F00] transition-colors">
                        <Edit size={15} />
                      </button>
                      <button className="p-1.5 rounded-lg text-[#A07850] hover:bg-[#FFCE99] hover:text-[#562F00] transition-colors">
                        <Eye size={15} />
                      </button>
                      <button onClick={() => handleDelete(product.id)} className="p-1.5 rounded-lg text-[#A07850] hover:bg-red-100 hover:text-red-600 transition-colors">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slide-Over Panel */}
      {slideOverOpen && (
        <>
          <div className="fixed inset-0 bg-black/30 z-40" onClick={() => setSlideOverOpen(false)} />
          <div className="fixed inset-y-0 right-0 w-full max-w-lg bg-[#FFFDF1] shadow-xl z-50 flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#F0E4C8]">
              <h2 className="font-display text-xl font-bold text-[#562F00]">
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button onClick={() => setSlideOverOpen(false)} className="p-2 rounded-lg text-[#A07850] hover:bg-[#FFF8E7]">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {/* Image Uploader */}
              <div>
                <label className="block text-sm font-semibold text-[#562F00] mb-2">Product Images (max 8)</label>
                <div className="grid grid-cols-4 gap-2">
                  {editingProduct?.images.map((img, i) => (
                    <div key={i} className="aspect-square rounded-xl overflow-hidden bg-[#FFF8E7] border border-[#F0E4C8]">
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </div>
                  ))}
                  <div className="aspect-square rounded-xl border-2 border-dashed border-[#F0E4C8] flex flex-col items-center justify-center cursor-pointer hover:border-[#FF9644] hover:bg-[#FFF8E7] transition-all">
                    <Upload size={20} className="text-[#A07850] mb-1" />
                    <span className="text-xs text-[#A07850]">Upload</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#562F00] mb-1.5">Product Name</label>
                <input
                  defaultValue={editingProduct?.name || ''}
                  className="w-full px-4 py-3 rounded-xl border border-[#F0E4C8] bg-[#FFF8E7] text-[#562F00] focus:outline-none focus:ring-2 focus:ring-[#FF9644]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#562F00] mb-1.5">Description</label>
                <textarea
                  defaultValue={editingProduct?.description || ''}
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-[#F0E4C8] bg-[#FFF8E7] text-[#562F00] focus:outline-none focus:ring-2 focus:ring-[#FF9644] resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#562F00] mb-1.5">Price (₱)</label>
                  <input
                    type="number"
                    defaultValue={editingProduct?.price || ''}
                    className="w-full px-4 py-3 rounded-xl border border-[#F0E4C8] bg-[#FFF8E7] text-[#562F00] focus:outline-none focus:ring-2 focus:ring-[#FF9644]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#562F00] mb-1.5">Compare Price (₱)</label>
                  <input
                    type="number"
                    defaultValue={editingProduct?.comparePrice || ''}
                    className="w-full px-4 py-3 rounded-xl border border-[#F0E4C8] bg-[#FFF8E7] text-[#562F00] focus:outline-none focus:ring-2 focus:ring-[#FF9644]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#562F00] mb-1.5">Stock Quantity</label>
                  <input
                    type="number"
                    defaultValue={editingProduct?.stockQty || ''}
                    className="w-full px-4 py-3 rounded-xl border border-[#F0E4C8] bg-[#FFF8E7] text-[#562F00] focus:outline-none focus:ring-2 focus:ring-[#FF9644]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#562F00] mb-1.5">Category</label>
                  <select
                    defaultValue={editingProduct?.categoryId || ''}
                    className="w-full px-4 py-3 rounded-xl border border-[#F0E4C8] bg-[#FFF8E7] text-[#562F00] focus:outline-none focus:ring-2 focus:ring-[#FF9644]"
                  >
                    <option value="2">Electronics</option>
                    <option value="1">Fashion</option>
                    <option value="3">Home & Living</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#562F00] mb-1.5">Tags (comma separated)</label>
                <input
                  defaultValue={editingProduct?.tags.join(', ') || ''}
                  className="w-full px-4 py-3 rounded-xl border border-[#F0E4C8] bg-[#FFF8E7] text-[#562F00] focus:outline-none focus:ring-2 focus:ring-[#FF9644]"
                />
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[#F0E4C8] flex gap-3">
              <button
                onClick={() => setSlideOverOpen(false)}
                className="flex-1 py-3 rounded-xl border-2 border-[#F0E4C8] text-[#562F00] font-semibold hover:bg-[#FFF8E7] transition-all"
              >
                Cancel
              </button>
              <button
                onClick={() => { handleSave(); toast.success('Saved as draft'); }}
                className="flex-1 py-3 rounded-xl border-2 border-[#562F00] text-[#562F00] font-semibold hover:bg-[#562F00] hover:text-[#FFFDF1] transition-all"
              >
                Save Draft
              </button>
              <button
                onClick={handleSave}
                className="flex-1 py-3 rounded-xl bg-[#FF9644] text-[#562F00] font-semibold hover:bg-[#E07A28] transition-all"
              >
                Submit
              </button>
            </div>
          </div>
        </>
      )}
    </SellerLayout>
  );
}
