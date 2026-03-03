import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#562F00] text-[#FFCE99] mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="mb-4">
              <span className="font-display text-3xl font-bold text-[#FFFDF1]">KOLI</span>
              <span className="font-display text-3xl font-light text-[#FF9644]">.</span>
            </div>
            <p className="text-sm text-[#A07850] leading-relaxed mb-4">
              Premium shopping experience for Southeast Asian markets. Discover quality products from trusted sellers.
            </p>
            <div className="flex gap-3">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="p-2 rounded-lg bg-[#3D2200] hover:bg-[#FF9644] hover:text-[#562F00] transition-colors">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-[#FFFDF1] font-semibold mb-3">Shop</h4>
            <ul className="space-y-2">
              {['New Arrivals', 'Best Sellers', 'Flash Deals', 'All Categories', 'Brands'].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm text-[#A07850] hover:text-[#FFCE99] transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Sellers */}
          <div>
            <h4 className="text-[#FFFDF1] font-semibold mb-3">Sellers</h4>
            <ul className="space-y-2">
              {['Become a Seller', 'Seller Center', 'Seller Policies', 'Advertising', 'Seller Support'].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm text-[#A07850] hover:text-[#FFCE99] transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-[#FFFDF1] font-semibold mb-3">Stay Updated</h4>
            <p className="text-sm text-[#A07850] mb-3">Get exclusive deals and updates in your inbox.</p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 rounded-lg bg-[#3D2200] border border-[#7A4500] text-[#FFFDF1] placeholder-[#A07850] text-sm focus:outline-none focus:border-[#FF9644]"
              />
              <button type="submit" className="px-3 py-2 rounded-lg bg-[#FF9644] text-[#562F00] font-semibold text-sm hover:bg-[#E07A28] transition-colors">
                →
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-[#3D2200] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#A07850]">© 2024 KOLI Store. All rights reserved.</p>
          <div className="flex gap-4">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(item => (
              <a key={item} href="#" className="text-xs text-[#A07850] hover:text-[#FFCE99] transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
