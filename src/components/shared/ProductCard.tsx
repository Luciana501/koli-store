import { Heart, ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Product } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { StarRating } from './StarRating';
import { formatCurrency, getDiscountPercent } from '@/utils/format';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
  variant?: 'grid' | 'list' | 'compact';
  style?: React.CSSProperties;
}

export function ProductCard({ product, variant = 'grid', style }: ProductCardProps) {
  const navigate = useNavigate();
  const addToCart = useCartStore(s => s.addToCart);
  const toggleWishlist = useWishlistStore(s => s.toggleWishlist);
  const isWishlisted = useWishlistStore(s => s.isWishlisted(product.id));

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
    toast.success('Added to cart!', { duration: 1500 });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist!', { duration: 1500 });
  };

  if (variant === 'list') {
    return (
      <div
        className="flex gap-4 bg-[#FFF8E7] rounded-xl p-4 shadow-[0_2px_12px_rgba(86,47,0,0.08)] hover:shadow-[0_8px_32px_rgba(86,47,0,0.14)] transition-all duration-200 cursor-pointer"
        style={style}
        onClick={() => navigate(`/product/${product.slug}`)}
      >
        <div className="w-24 h-24 rounded-lg overflow-hidden bg-[#FFFDF1] flex-shrink-0">
          <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[#562F00] font-medium text-sm line-clamp-2 mb-1">{product.name}</p>
          <StarRating rating={product.ratingAvg} count={product.reviewCount} />
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[#FF9644] font-bold">{formatCurrency(product.price)}</span>
            {product.comparePrice && (
              <span className="text-[#A07850] text-xs line-through">{formatCurrency(product.comparePrice)}</span>
            )}
          </div>
        </div>
        <button onClick={handleAddToCart} className="koli-btn-primary px-3 py-2 text-sm rounded-lg self-center">
          <ShoppingCart size={16} />
        </button>
      </div>
    );
  }

  return (
    <div
      className="group relative bg-[#FFF8E7] rounded-xl shadow-[0_2px_12px_rgba(86,47,0,0.08)] hover:shadow-[0_8px_32px_rgba(86,47,0,0.14)] hover:-translate-y-1 transition-all duration-200 overflow-hidden cursor-pointer"
      style={style}
      onClick={() => navigate(`/product/${product.slug}`)}
    >
      {/* Discount Badge */}
      {product.comparePrice && (
        <span className="absolute top-2 left-2 z-10 bg-[#FF9644] text-[#562F00] text-xs font-bold px-2 py-1 rounded-md">
          -{getDiscountPercent(product.price, product.comparePrice)}%
        </span>
      )}

      {/* Wishlist Toggle */}
      <button
        onClick={handleWishlist}
        className="absolute top-2 right-2 z-10 p-1.5 rounded-full bg-white/80 backdrop-blur-sm hover:bg-[#FFCE99] transition-colors"
      >
        <Heart
          size={16}
          className={isWishlisted ? 'fill-[#FF9644] text-[#FF9644]' : 'text-[#A07850]'}
        />
      </button>

      {/* Image */}
      <div className="aspect-square overflow-hidden bg-[#FFFDF1]">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Quick Add Overlay */}
      <div className="absolute left-0 right-0 bottom-[108px] translate-y-full group-hover:translate-y-0 transition-transform duration-200 z-10">
        <button
          onClick={handleAddToCart}
          className="w-full bg-[#562F00] text-[#FFFDF1] py-2 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#3D2200] transition-colors"
        >
          <ShoppingCart size={14} />
          Add to Cart
        </button>
      </div>

      {/* Info */}
      <div className="p-3">
        <p className="text-[#562F00] text-sm font-medium line-clamp-2 mb-1 min-h-[2.5rem]">
          {product.name}
        </p>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[#FF9644] font-bold text-base">{formatCurrency(product.price)}</span>
          {product.comparePrice && (
            <span className="text-[#A07850] text-xs line-through">{formatCurrency(product.comparePrice)}</span>
          )}
        </div>
        <StarRating rating={product.ratingAvg} count={product.reviewCount} />
        <p className="text-[#A07850] text-xs mt-1 truncate">{product.sellerName}</p>
      </div>
    </div>
  );
}
