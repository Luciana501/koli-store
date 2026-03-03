import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ProductCard } from '@/components/shared/ProductCard';
import { mockProducts, mockCategories } from '@/data/mockData';
import { Product } from '@/types';

type SortOption = 'relevance' | 'price-asc' | 'price-desc' | 'rating' | 'newest';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 20000]);
  const [minRating, setMinRating] = useState(0);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = mockProducts.filter(p => {
    const matchesQuery = !query || p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.tags.some(t => t.toLowerCase().includes(query.toLowerCase()));
    const matchesCat = !selectedCategory || p.categoryId === selectedCategory;
    const matchesPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
    const matchesRating = p.ratingAvg >= minRating;
    return matchesQuery && matchesCat && matchesPrice && matchesRating;
  });

  const sorted = [...filtered].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc': return a.price - b.price;
      case 'price-desc': return b.price - a.price;
      case 'rating': return b.ratingAvg - a.ratingAvg;
      case 'newest': return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      default: return 0;
    }
  });

  return (
    <div className="min-h-screen bg-[#FFFDF1]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            {query ? (
              <h1 className="font-display text-2xl font-bold text-[#562F00]">
                Results for "{query}"
              </h1>
            ) : (
              <h1 className="font-display text-2xl font-bold text-[#562F00]">All Products</h1>
            )}
            <p className="text-[#A07850] text-sm mt-1">{sorted.length} products found</p>
          </div>

          {/* Sort */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[#F0E4C8] text-[#562F00] text-sm hover:bg-[#FFF8E7] transition-colors"
            >
              <SlidersHorizontal size={16} /> Filters
            </button>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as SortOption)}
              className="px-4 py-2 rounded-xl border border-[#F0E4C8] bg-[#FFF8E7] text-[#562F00] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF9644] cursor-pointer"
            >
              <option value="relevance">Relevance</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Filters Panel */}
          {filtersOpen && (
            <div className="w-64 flex-shrink-0">
              <div className="bg-[#FFF8E7] rounded-2xl p-5 shadow-[0_2px_12px_rgba(86,47,0,0.08)] sticky top-24">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-semibold text-[#562F00]">Filters</h3>
                  <button onClick={() => setFiltersOpen(false)} className="text-[#A07850] hover:text-[#562F00]">
                    <X size={16} />
                  </button>
                </div>

                {/* Categories */}
                <div className="mb-5">
                  <h4 className="text-sm font-semibold text-[#562F00] mb-3">Category</h4>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        value=""
                        checked={selectedCategory === ''}
                        onChange={() => setSelectedCategory('')}
                        className="accent-[#FF9644]"
                      />
                      <span className="text-sm text-[#562F00]">All Categories</span>
                    </label>
                    {mockCategories.map(cat => (
                      <label key={cat.id} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="category"
                          value={cat.id}
                          checked={selectedCategory === cat.id}
                          onChange={() => setSelectedCategory(cat.id)}
                          className="accent-[#FF9644]"
                        />
                        <span className="text-sm text-[#562F00]">{cat.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Rating */}
                <div className="mb-5">
                  <h4 className="text-sm font-semibold text-[#562F00] mb-3">Min Rating</h4>
                  <div className="space-y-2">
                    {[0, 3, 4, 4.5].map(r => (
                      <label key={r} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="rating"
                          value={r}
                          checked={minRating === r}
                          onChange={() => setMinRating(r)}
                          className="accent-[#FF9644]"
                        />
                        <span className="text-sm text-[#562F00]">
                          {r === 0 ? 'Any' : `${r}+ ★`}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => { setSelectedCategory(''); setMinRating(0); setPriceRange([0, 20000]); }}
                  className="w-full py-2 rounded-lg text-sm text-[#A07850] hover:text-[#562F00] border border-[#F0E4C8] transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          )}

          {/* Products Grid */}
          <div className="flex-1">
            {sorted.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
                {sorted.map((product, i) => (
                  <ProductCard key={product.id} product={product} style={{ animationDelay: `${i * 30}ms` }} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="font-display text-2xl text-[#562F00] mb-2">No products found</p>
                <p className="text-[#A07850]">Try adjusting your filters or search terms.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
