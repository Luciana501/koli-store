import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ProductCard } from '@/components/shared/ProductCard';
import { useWishlistStore } from '@/store/wishlistStore';
import { mockProducts } from '@/data/mockData';

export default function WishlistPage() {
  const { productIds } = useWishlistStore();
  const wishlistProducts = mockProducts.filter(p => productIds.includes(p.id));

  return (
    <div className="min-h-screen bg-[#FFFDF1]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-[#562F00]">My Wishlist</h1>
          <p className="text-[#A07850] mt-1">{wishlistProducts.length} saved items</p>
        </div>

        {wishlistProducts.length === 0 ? (
          <div className="text-center py-20">
            <Heart size={64} className="mx-auto text-[#FFCE99] mb-4" />
            <p className="font-display text-2xl text-[#562F00] mb-2">Your wishlist is empty</p>
            <p className="text-[#A07850] mb-6">Save products you love by clicking the heart icon.</p>
            <Link to="/" className="px-6 py-3 rounded-xl bg-[#FF9644] text-[#562F00] font-semibold hover:bg-[#E07A28] transition-all">
              Discover Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {wishlistProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} style={{ animationDelay: `${i * 50}ms` }} />
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
