import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingCart, Share2, Shield, Truck, RefreshCw, Star, ChevronRight, Minus, Plus } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ProductCard } from '@/components/shared/ProductCard';
import { StarRating } from '@/components/shared/StarRating';
import { OrderStatusBadge } from '@/components/shared/OrderStatusBadge';
import { mockProducts, mockReviews } from '@/data/mockData';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { formatCurrency, getDiscountPercent } from '@/utils/format';
import { toast } from 'sonner';

const TABS = ['Description', 'Specifications', 'Reviews'] as const;

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<typeof TABS[number]>('Description');
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('Natural');

  const product = mockProducts.find(p => p.slug === slug) || mockProducts[0];
  const reviews = mockReviews.filter(r => r.productId === product.id);
  const relatedProducts = mockProducts.filter(p => p.categoryId === product.categoryId && p.id !== product.id).slice(0, 4);

  const addToCart = useCartStore(s => s.addToCart);
  const toggleWishlist = useWishlistStore(s => s.toggleWishlist);
  const isWishlisted = useWishlistStore(s => s.isWishlisted(product.id));

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`${quantity}x ${product.name} added to cart!`);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  const ratingBreakdown = [5, 4, 3, 2, 1].map(star => ({
    star,
    count: reviews.filter(r => r.rating === star).length,
    pct: reviews.length > 0 ? (reviews.filter(r => r.rating === star).length / reviews.length) * 100 : 0,
  }));

  return (
    <div className="min-h-screen bg-[#FFFDF1]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-[#A07850] mb-6">
          <Link to="/" className="hover:text-[#FF9644] transition-colors">Home</Link>
          <ChevronRight size={14} />
          <Link to={`/category/${product.categoryId}`} className="hover:text-[#FF9644] transition-colors">{product.categoryName}</Link>
          <ChevronRight size={14} />
          <span className="text-[#562F00] truncate max-w-xs">{product.name}</span>
        </nav>

        {/* Main Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
          {/* Left: Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square rounded-2xl overflow-hidden bg-[#FFF8E7] shadow-[0_2px_12px_rgba(86,47,0,0.08)]">
              <img
                src={product.images[selectedImage] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 cursor-zoom-in"
              />
            </div>
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-18 h-18 rounded-xl overflow-hidden border-2 transition-all ${
                    i === selectedImage ? 'border-[#FF9644] shadow-[0_0_0_2px_#FFCE99]' : 'border-[#F0E4C8]'
                  }`}
                  style={{ width: 72, height: 72 }}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="space-y-5">
            {/* Category badge */}
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#FFCE99] text-[#562F00]">
              {product.categoryName}
            </span>

            <h1 className="font-display text-3xl font-semibold text-[#562F00] leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-4">
              <StarRating rating={product.ratingAvg} count={product.reviewCount} size="md" />
              <span className="text-[#A07850] text-sm">|</span>
              <span className="text-sm text-[#A07850]">{product.stockQty} in stock</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold text-[#FF9644]">{formatCurrency(product.price)}</span>
              {product.comparePrice && (
                <>
                  <span className="text-xl text-[#A07850] line-through">{formatCurrency(product.comparePrice)}</span>
                  <span className="px-2 py-0.5 rounded-lg bg-[#FF9644] text-[#562F00] text-sm font-bold">
                    -{getDiscountPercent(product.price, product.comparePrice)}% OFF
                  </span>
                </>
              )}
            </div>

            {/* Variants - Size */}
            <div>
              <p className="text-sm font-semibold text-[#562F00] mb-2">Size</p>
              <div className="flex gap-2 flex-wrap">
                {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium border-2 transition-all ${
                      selectedSize === size
                        ? 'border-[#FF9644] bg-[#FFCE99] text-[#562F00]'
                        : 'border-[#F0E4C8] text-[#562F00] hover:border-[#FF9644]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Variants - Color */}
            <div>
              <p className="text-sm font-semibold text-[#562F00] mb-2">Color: <span className="font-normal text-[#A07850]">{selectedColor}</span></p>
              <div className="flex gap-2">
                {['Natural', 'Cream', 'Sage', 'Terracotta'].map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border-2 transition-all ${
                      selectedColor === color
                        ? 'border-[#FF9644] bg-[#FFCE99] text-[#562F00]'
                        : 'border-[#F0E4C8] text-[#562F00] hover:border-[#FF9644]'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4">
              <p className="text-sm font-semibold text-[#562F00]">Quantity</p>
              <div className="flex items-center border-2 border-[#F0E4C8] rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-[#562F00] hover:bg-[#FFF8E7] transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="px-4 py-2 font-semibold text-[#562F00] min-w-[40px] text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stockQty, quantity + 1))}
                  className="px-3 py-2 text-[#562F00] hover:bg-[#FFF8E7] transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex gap-3">
              <button
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-[#FF9644] text-[#FF9644] font-semibold hover:bg-[#FFF8E7] transition-all active:scale-95"
              >
                <ShoppingCart size={18} />
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                className="flex-1 py-3 rounded-xl bg-[#FF9644] text-[#562F00] font-semibold hover:bg-[#E07A28] transition-all active:scale-95"
              >
                Buy Now
              </button>
              <button
                onClick={() => { toggleWishlist(product.id); toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist!'); }}
                className={`p-3 rounded-xl border-2 transition-all ${isWishlisted ? 'border-[#FF9644] bg-[#FFCE99]' : 'border-[#F0E4C8] hover:border-[#FF9644]'}`}
              >
                <Heart size={18} className={isWishlisted ? 'fill-[#FF9644] text-[#FF9644]' : 'text-[#562F00]'} />
              </button>
            </div>

            {/* Seller Card */}
            <div className="p-4 rounded-xl bg-[#FFF8E7] border border-[#F0E4C8]">
              <p className="text-xs text-[#A07850] mb-1">Sold by</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-[#562F00]">{product.sellerName}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Star size={12} className="fill-[#FF9644] text-[#FF9644]" />
                    <span className="text-xs text-[#A07850]">4.8 rating · 1,247 sales</span>
                  </div>
                </div>
                <button className="px-3 py-1.5 rounded-lg border border-[#F0E4C8] text-[#562F00] text-sm hover:bg-[#FFCE99] transition-colors">
                  Visit Shop
                </button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Shield, text: 'Buyer Protection' },
                { icon: Truck, text: 'Free Shipping ₱500+' },
                { icon: RefreshCw, text: '30-Day Returns' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-[#FFF8E7] text-center">
                  <Icon size={18} className="text-[#FF9644]" />
                  <span className="text-xs text-[#562F00] font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-12">
          <div className="flex gap-0 border-b border-[#F0E4C8] mb-6">
            {TABS.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 text-sm font-semibold border-b-2 transition-all -mb-px ${
                  activeTab === tab
                    ? 'border-[#FF9644] text-[#FF9644]'
                    : 'border-transparent text-[#A07850] hover:text-[#562F00]'
                }`}
              >
                {tab} {tab === 'Reviews' && `(${reviews.length})`}
              </button>
            ))}
          </div>

          {activeTab === 'Description' && (
            <div className="prose max-w-none">
              <p className="text-[#562F00] leading-relaxed text-base">{product.description}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {product.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-[#FFCE99] text-[#562F00] text-sm">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'Specifications' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                ['Category', product.categoryName],
                ['Stock', `${product.stockQty} units`],
                ['Rating', `${product.ratingAvg}/5.0`],
                ['Reviews', product.reviewCount.toString()],
                ['Seller', product.sellerName],
                ['Status', product.status],
              ].map(([key, val]) => (
                <div key={key} className="flex gap-4 p-3 rounded-xl bg-[#FFF8E7]">
                  <span className="text-[#A07850] text-sm font-medium w-28 flex-shrink-0">{key}</span>
                  <span className="text-[#562F00] text-sm capitalize">{val}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'Reviews' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Rating Summary */}
              <div className="lg:col-span-1">
                <div className="text-center p-6 rounded-2xl bg-[#FFF8E7]">
                  <div className="text-6xl font-bold text-[#562F00] mb-2">{product.ratingAvg.toFixed(1)}</div>
                  <StarRating rating={product.ratingAvg} size="md" />
                  <p className="text-[#A07850] text-sm mt-2">{product.reviewCount} reviews</p>
                </div>
                <div className="mt-4 space-y-2">
                  {ratingBreakdown.map(({ star, count, pct }) => (
                    <div key={star} className="flex items-center gap-3">
                      <span className="text-sm text-[#562F00] w-4">{star}</span>
                      <Star size={12} className="fill-[#FF9644] text-[#FF9644] flex-shrink-0" />
                      <div className="flex-1 h-2 rounded-full bg-[#F0E4C8] overflow-hidden">
                        <div className="h-full bg-[#FF9644] rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-xs text-[#A07850] w-4">{count}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reviews List */}
              <div className="lg:col-span-2 space-y-4">
                {reviews.length > 0 ? reviews.map(review => (
                  <div key={review.id} className="p-5 rounded-2xl bg-[#FFF8E7] border border-[#F0E4C8]">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        {review.userAvatar ? (
                          <img src={review.userAvatar} alt={review.userName} className="w-10 h-10 rounded-full object-cover" />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-[#FFCE99] flex items-center justify-center text-[#562F00] font-semibold">
                            {review.userName[0]}
                          </div>
                        )}
                        <div>
                          <p className="font-semibold text-[#562F00] text-sm">{review.userName}</p>
                          {review.isVerifiedPurchase && (
                            <span className="text-xs text-green-600 flex items-center gap-1">
                              <Shield size={10} /> Verified Purchase
                            </span>
                          )}
                        </div>
                      </div>
                      <StarRating rating={review.rating} />
                    </div>
                    <h4 className="font-semibold text-[#562F00] mb-1">{review.title}</h4>
                    <p className="text-[#A07850] text-sm leading-relaxed">{review.body}</p>
                  </div>
                )) : (
                  <div className="text-center py-12 text-[#A07850]">
                    <Star size={40} className="mx-auto mb-3 opacity-30" />
                    <p>No reviews yet. Be the first to review!</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mb-8">
            <h2 className="font-display text-2xl font-bold text-[#562F00] mb-6">You Might Also Like</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {relatedProducts.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>

      <Footer />
    </div>
  );
}
