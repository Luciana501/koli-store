import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Tag, ChevronRight } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useCartStore } from '@/store/cartStore';
import { formatCurrency } from '@/utils/format';

export default function CartPage() {
  const navigate = useNavigate();
  const { items, updateQuantity, removeFromCart, clearCart, getTotalPrice } = useCartStore();
  const [discountCode, setDiscountCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const subtotal = getTotalPrice();
  const shippingFee = subtotal >= 500 ? 0 : 150;
  const total = subtotal + shippingFee - discount;

  const groupedBySeller = items.reduce((acc, item) => {
    const seller = item.product.sellerName;
    if (!acc[seller]) acc[seller] = [];
    acc[seller].push(item);
    return acc;
  }, {} as Record<string, typeof items>);

  const handleApplyDiscount = () => {
    if (discountCode === 'KOLI10') {
      setDiscount(Math.round(subtotal * 0.1));
    } else {
      setDiscount(0);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#FFFDF1]">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
          <div className="max-w-md mx-auto">
            <ShoppingBag size={80} className="mx-auto text-[#FFCE99] mb-6" />
            <h2 className="font-display text-3xl font-bold text-[#562F00] mb-3">Your cart is empty</h2>
            <p className="text-[#A07850] mb-8">Add some products to get started with your shopping.</p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FF9644] text-[#562F00] font-semibold hover:bg-[#E07A28] transition-all"
            >
              Continue Shopping
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFDF1]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display text-3xl font-bold text-[#562F00]">Shopping Cart</h1>
            <p className="text-[#A07850] text-sm mt-1">{items.length} item{items.length !== 1 ? 's' : ''}</p>
          </div>
          <button onClick={clearCart} className="text-sm text-red-500 hover:text-red-700 transition-colors">
            Clear all
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {Object.entries(groupedBySeller).map(([seller, sellerItems]) => (
              <div key={seller} className="bg-[#FFF8E7] rounded-2xl p-5 shadow-[0_2px_12px_rgba(86,47,0,0.08)]">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#F0E4C8]">
                  <div className="w-6 h-6 rounded-full bg-[#FFCE99] flex items-center justify-center">
                    <span className="text-[#562F00] text-xs font-bold">S</span>
                  </div>
                  <span className="font-semibold text-[#562F00] text-sm">{seller}</span>
                </div>

                <div className="space-y-4">
                  {sellerItems.map(item => (
                    <div key={item.id} className="flex gap-4">
                      <div
                        className="w-20 h-20 rounded-xl overflow-hidden bg-[#FFFDF1] flex-shrink-0 cursor-pointer hover:opacity-90 transition-opacity"
                        onClick={() => navigate(`/product/${item.product.slug}`)}
                      >
                        <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3
                          className="font-medium text-[#562F00] text-sm line-clamp-2 cursor-pointer hover:text-[#FF9644] transition-colors mb-1"
                          onClick={() => navigate(`/product/${item.product.slug}`)}
                        >
                          {item.product.name}
                        </h3>
                        <p className="text-[#A07850] text-xs mb-2">{item.product.categoryName}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center border border-[#F0E4C8] rounded-lg overflow-hidden">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="px-2 py-1.5 text-[#562F00] hover:bg-[#FFCE99] transition-colors"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="px-3 py-1.5 text-[#562F00] font-medium text-sm min-w-[32px] text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="px-2 py-1.5 text-[#562F00] hover:bg-[#FFCE99] transition-colors"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <span className="font-bold text-[#FF9644]">{formatCurrency(item.product.price * item.quantity)}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 text-[#A07850] hover:text-red-500 hover:bg-red-50 rounded-lg transition-all self-start"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#FFF8E7] rounded-2xl p-5 shadow-[0_2px_12px_rgba(86,47,0,0.08)] sticky top-24">
              <h2 className="font-display text-xl font-bold text-[#562F00] mb-4">Order Summary</h2>

              {/* Discount Code */}
              <div className="flex gap-2 mb-4">
                <div className="relative flex-1">
                  <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A07850]" />
                  <input
                    type="text"
                    value={discountCode}
                    onChange={e => setDiscountCode(e.target.value.toUpperCase())}
                    placeholder="KOLI10"
                    className="w-full pl-8 pr-3 py-2 rounded-lg border border-[#F0E4C8] bg-[#FFFDF1] text-[#562F00] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF9644]"
                  />
                </div>
                <button
                  onClick={handleApplyDiscount}
                  className="px-3 py-2 rounded-lg bg-[#562F00] text-[#FFFDF1] text-sm font-medium hover:bg-[#3D2200] transition-colors"
                >
                  Apply
                </button>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 py-4 border-t border-[#F0E4C8]">
                <div className="flex justify-between text-sm">
                  <span className="text-[#A07850]">Subtotal</span>
                  <span className="text-[#562F00] font-medium">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#A07850]">Shipping</span>
                  <span className={shippingFee === 0 ? 'text-green-600 font-medium' : 'text-[#562F00] font-medium'}>
                    {shippingFee === 0 ? 'FREE' : formatCurrency(shippingFee)}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-green-600">Discount (KOLI10)</span>
                    <span className="text-green-600 font-medium">-{formatCurrency(discount)}</span>
                  </div>
                )}
              </div>

              <div className="flex justify-between py-4 border-t border-[#F0E4C8]">
                <span className="font-bold text-[#562F00]">Total</span>
                <span className="font-bold text-[#FF9644] text-xl">{formatCurrency(total)}</span>
              </div>

              {subtotal < 500 && (
                <p className="text-xs text-[#A07850] mb-4 text-center">
                  Add {formatCurrency(500 - subtotal)} more for free shipping!
                </p>
              )}

              <button
                onClick={() => navigate('/checkout')}
                className="w-full py-3 rounded-xl bg-[#FF9644] text-[#562F00] font-semibold text-center hover:bg-[#E07A28] transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                Proceed to Checkout
                <ArrowRight size={18} />
              </button>

              <Link
                to="/"
                className="block text-center text-sm text-[#A07850] mt-3 hover:text-[#562F00] transition-colors"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
