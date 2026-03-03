import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, Search, User, Menu, X, ChevronDown } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { UserRole } from '@/types';

export function Navbar() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  
  const totalItems = useCartStore(s => s.getTotalItems());
  const { user, switchRole } = useAuthStore();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleRoleSwitch = (role: UserRole) => {
    switchRole(role);
    setRoleDropdownOpen(false);
    if (role === 'seller') navigate('/seller');
    else if (role === 'admin') navigate('/admin');
    else navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#FFFDF1] border-b border-[#F0E4C8] shadow-[0_2px_12px_rgba(86,47,0,0.06)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-4 h-16">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <span className="font-display text-2xl font-bold text-[#562F00]">KOLI</span>
            <span className="font-display text-2xl font-light text-[#FF9644]">.</span>
          </Link>

          {/* Search Bar — desktop */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search products, brands, categories..."
                className="w-full pl-4 pr-12 py-2.5 rounded-xl border border-[#F0E4C8] bg-[#FFF8E7] text-[#562F00] placeholder-[#A07850] focus:outline-none focus:ring-2 focus:ring-[#FF9644] focus:border-transparent text-sm transition-all"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg bg-[#FF9644] text-[#562F00] hover:bg-[#E07A28] transition-colors"
              >
                <Search size={16} />
              </button>
            </div>
          </form>

          {/* Actions */}
          <div className="flex items-center gap-1 ml-auto md:ml-0">
            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="p-2 rounded-lg text-[#562F00] hover:bg-[#FFCE99] transition-colors relative"
            >
              <Heart size={22} />
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="p-2 rounded-lg text-[#562F00] hover:bg-[#FFCE99] transition-colors relative"
            >
              <ShoppingCart size={22} />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] rounded-full bg-[#FF9644] text-[#562F00] text-xs font-bold flex items-center justify-center px-1">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* User / Role switcher */}
            <div className="relative">
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-[#562F00] hover:bg-[#FFCE99] transition-colors"
              >
                {user?.avatarUrl ? (
                  <img src={user.avatarUrl} alt={user.fullName} className="w-7 h-7 rounded-full object-cover" />
                ) : (
                  <User size={22} />
                )}
                <span className="hidden sm:block text-sm font-medium max-w-[80px] truncate">
                  {user?.fullName?.split(' ')[0] || 'Guest'}
                </span>
                <ChevronDown size={14} />
              </button>

              {roleDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-[#FFFDF1] border border-[#F0E4C8] rounded-xl shadow-[0_8px_32px_rgba(86,47,0,0.14)] py-2 z-50">
                  <div className="px-4 py-2 border-b border-[#F0E4C8] mb-1">
                    <p className="text-xs text-[#A07850]">Signed in as</p>
                    <p className="text-sm font-semibold text-[#562F00] truncate">{user?.email}</p>
                  </div>
                  
                  <p className="px-4 py-1 text-xs font-semibold text-[#A07850] uppercase tracking-wide">Switch View</p>
                  
                  {(['customer', 'seller', 'admin'] as UserRole[]).map(role => (
                    <button
                      key={role}
                      onClick={() => handleRoleSwitch(role)}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-[#FFF8E7] transition-colors capitalize flex items-center justify-between ${user?.role === role ? 'text-[#FF9644] font-semibold' : 'text-[#562F00]'}`}
                    >
                      {role === 'customer' ? '🛍️ Customer' : role === 'seller' ? '🏪 Seller' : '⚙️ Admin'}
                      {user?.role === role && <span className="text-xs bg-[#FFCE99] text-[#562F00] px-1.5 py-0.5 rounded-full">Active</span>}
                    </button>
                  ))}

                  <div className="border-t border-[#F0E4C8] mt-1 pt-1">
                    <Link to="/profile" onClick={() => setRoleDropdownOpen(false)} className="block px-4 py-2 text-sm text-[#562F00] hover:bg-[#FFF8E7]">My Profile</Link>
                    <Link to="/orders" onClick={() => setRoleDropdownOpen(false)} className="block px-4 py-2 text-sm text-[#562F00] hover:bg-[#FFF8E7]">My Orders</Link>
                    <Link to="/login" onClick={() => { setRoleDropdownOpen(false); }} className="block px-4 py-2 text-sm text-red-600 hover:bg-[#FFF8E7]">Sign Out</Link>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-[#562F00] hover:bg-[#FFCE99] transition-colors"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-4 pr-12 py-2.5 rounded-xl border border-[#F0E4C8] bg-[#FFF8E7] text-[#562F00] placeholder-[#A07850] focus:outline-none focus:ring-2 focus:ring-[#FF9644] text-sm"
              />
              <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg bg-[#FF9644] text-[#562F00]">
                <Search size={16} />
              </button>
            </form>
          </div>
        )}
      </div>
    </nav>
  );
}
