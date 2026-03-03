import { useParams } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ProductCard } from '@/components/shared/ProductCard';
import { mockProducts, mockCategories } from '@/data/mockData';

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const category = mockCategories.find(c => c.slug === slug);
  const products = mockProducts.filter(p => p.categoryId === category?.id);

  return (
    <div className="min-h-screen bg-[#FFFDF1]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl">{category?.iconUrl}</span>
            <h1 className="font-display text-3xl font-bold text-[#562F00]">{category?.name || 'Category'}</h1>
          </div>
          <p className="text-[#A07850]">{products.length} products</p>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} style={{ animationDelay: `${i * 50}ms` }} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="font-display text-2xl text-[#562F00] mb-2">No products in this category yet</p>
            <p className="text-[#A07850]">Check back soon for new arrivals!</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
