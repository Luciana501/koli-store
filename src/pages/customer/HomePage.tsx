import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Clock, ArrowRight, Zap, TrendingUp, Star } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ProductCard } from '@/components/shared/ProductCard';
import { mockProducts, mockCategories } from '@/data/mockData';

// Hero slides
const heroSlides = [
  {
    id: 1,
    title: 'Style Meets Comfort',
    subtitle: 'Discover curated fashion from top Filipino sellers',
    cta: 'Shop Fashion',
    link: '/category/fashion',
    bg: 'from-[#562F00] to-[#8B4513]',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=80',
  },
  {
    id: 2,
    title: 'Tech for Every Lifestyle',
    subtitle: 'Premium gadgets at unbeatable prices',
    cta: 'Explore Electronics',
    link: '/category/electronics',
    bg: 'from-[#1a1a2e] to-[#16213e]',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80',
  },
  {
    id: 3,
    title: 'Make Your Home Beautiful',
    subtitle: 'Warm, inviting decor crafted with love',
    cta: 'Shop Home & Living',
    link: '/category/home-living',
    bg: 'from-[#3D2200] to-[#562F00]',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80',
  },
];

// Countdown timer hook
function useCountdown(targetHours: number) {
  const [timeLeft, setTimeLeft] = useState({ h: targetHours, m: 45, s: 30 });
  
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        const totalSecs = prev.h * 3600 + prev.m * 60 + prev.s - 1;
        if (totalSecs <= 0) return { h: targetHours, m: 0, s: 0 };
        return {
          h: Math.floor(totalSecs / 3600),
          m: Math.floor((totalSecs % 3600) / 60),
          s: totalSecs % 60,
        };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [targetHours]);

  return timeLeft;
}

export default function HomePage() {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const timeLeft = useCountdown(5);
  
  const featuredProducts = mockProducts.filter(p => p.isFeatured);
  const flashDeals = mockProducts.filter(p => p.comparePrice).slice(0, 6);
  const newArrivals = mockProducts.slice(-4);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const padTime = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="min-h-screen bg-[#FFFDF1]">
      <Navbar />

      {/* Hero Banner */}
      <section className="relative overflow-hidden" style={{ height: '480px' }}>
        {heroSlides.map((slide, i) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ${i === currentSlide ? 'opacity-100' : 'opacity-0'}`}
          >
            <div className="absolute inset-0">
              <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
              <div className={`absolute inset-0 bg-gradient-to-r ${slide.bg} opacity-75`} />
            </div>
            {/* Noise texture overlay */}
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")" }} />
            
            <div className="relative h-full max-w-7xl mx-auto px-6 flex items-center">
              <div className="max-w-lg">
                <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
                  {slide.title}
                </h1>
                <p className="text-white/80 text-lg mb-6">{slide.subtitle}</p>
                <Link
                  to={slide.link}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FF9644] text-[#562F00] font-semibold hover:bg-[#E07A28] transition-all active:scale-95"
                >
                  {slide.cta}
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        ))}

        {/* Slide Controls */}
        <button
          onClick={() => setCurrentSlide(prev => (prev - 1 + heroSlides.length) % heroSlides.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors z-10"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={() => setCurrentSlide(prev => (prev + 1) % heroSlides.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors z-10"
        >
          <ChevronRight size={20} />
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-2 rounded-full transition-all ${i === currentSlide ? 'w-6 bg-[#FF9644]' : 'w-2 bg-white/50'}`}
            />
          ))}
        </div>
      </section>

      {/* Category Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center gap-2 mb-4">
          <h2 className="font-display text-xl font-semibold text-[#562F00]">Browse Categories</h2>
        </div>
        <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
          {mockCategories.map(cat => (
            <Link
              key={cat.id}
              to={`/category/${cat.slug}`}
              className="flex-shrink-0 flex flex-col items-center gap-2 group"
            >
              <div className="w-16 h-16 rounded-full bg-[#FFF8E7] border-2 border-[#F0E4C8] flex items-center justify-center text-2xl group-hover:bg-[#FFCE99] group-hover:border-[#FF9644] transition-all shadow-[0_2px_8px_rgba(86,47,0,0.06)]">
                {cat.iconUrl}
              </div>
              <span className="text-xs font-medium text-[#562F00] whitespace-nowrap">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Flash Deals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="bg-[#562F00] rounded-2xl p-6 overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#FF9644]">
                <Zap size={20} className="text-[#562F00]" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-[#FFFDF1]">Flash Deals</h2>
                <p className="text-[#FFCE99] text-xs">Limited time offers</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-[#FFCE99]" />
              <div className="flex gap-1">
                {[padTime(timeLeft.h), padTime(timeLeft.m), padTime(timeLeft.s)].map((unit, i) => (
                  <span key={i} className="flex items-center">
                    <span className="bg-[#FF9644] text-[#562F00] font-bold text-sm px-2 py-1 rounded-md min-w-[32px] text-center">
                      {unit}
                    </span>
                    {i < 2 && <span className="text-[#FFCE99] mx-0.5 font-bold">:</span>}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Products */}
          <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
            {flashDeals.map((product, i) => (
              <div key={product.id} className="flex-shrink-0 w-48">
                <ProductCard
                  product={product}
                  style={{ animationDelay: `${i * 50}ms` }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <TrendingUp size={22} className="text-[#FF9644]" />
            <div>
              <h2 className="font-display text-2xl font-bold text-[#562F00]">Featured Products</h2>
              <p className="text-[#A07850] text-sm">Handpicked by our team</p>
            </div>
          </div>
          <Link to="/search" className="flex items-center gap-1 text-[#FF9644] font-medium text-sm hover:underline">
            View all <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {mockProducts.slice(0, 10).map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              style={{ animationDelay: `${i * 50}ms` }}
            />
          ))}
        </div>
      </section>

      {/* Promo Banners */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            className="relative rounded-2xl overflow-hidden cursor-pointer group"
            style={{ height: '180px' }}
            onClick={() => navigate('/category/beauty')}
          >
            <img
              src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80"
              alt="Beauty"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#562F00]/80 to-transparent flex items-center p-6">
              <div>
                <span className="text-[#FFCE99] text-xs font-semibold uppercase tracking-wider">Beauty & Skincare</span>
                <h3 className="font-display text-2xl font-bold text-white mt-1">Glow Season</h3>
                <p className="text-white/70 text-sm mt-1">Up to 40% off</p>
              </div>
            </div>
          </div>
          <div
            className="relative rounded-2xl overflow-hidden cursor-pointer group"
            style={{ height: '180px' }}
            onClick={() => navigate('/category/sports')}
          >
            <img
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80"
              alt="Sports"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1a3a1a]/80 to-transparent flex items-center p-6">
              <div>
                <span className="text-[#90EE90] text-xs font-semibold uppercase tracking-wider">Sports & Fitness</span>
                <h3 className="font-display text-2xl font-bold text-white mt-1">Train Hard</h3>
                <p className="text-white/70 text-sm mt-1">New arrivals weekly</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Star size={22} className="text-[#FF9644]" />
            <div>
              <h2 className="font-display text-2xl font-bold text-[#562F00]">New Arrivals</h2>
              <p className="text-[#A07850] text-sm">Fresh additions this week</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {newArrivals.map((product, i) => (
            <ProductCard key={product.id} product={product} style={{ animationDelay: `${i * 50}ms` }} />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
