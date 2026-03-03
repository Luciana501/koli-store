import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Package, ShoppingCart, BarChart2, Settings, LogOut,
  Bell, ChevronDown, Menu, X
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';

const navItems = [
  { to: '/seller', label: 'Overview', icon: LayoutDashboard, exact: true },
  { to: '/seller/products', label: 'Products', icon: Package },
  { to: '/seller/orders', label: 'Orders', icon: ShoppingCart },
  { to: '/seller/analytics', label: 'Analytics', icon: BarChart2 },
  { to: '/seller/settings', label: 'Settings', icon: Settings },
];

interface SellerLayoutProps {
  children: React.ReactNode;
}

export function SellerLayout({ children }: SellerLayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, switchRole } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (to: string, exact?: boolean) => {
    if (exact) return location.pathname === to;
    return location.pathname.startsWith(to);
  };

  return (
    <div className="flex h-screen bg-[#FFFDF1] overflow-hidden">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#562F00] transform transition-transform duration-200 
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0 flex flex-col`}>
        
        {/* Logo */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#3D2200]">
          <Link to="/">
            <span className="font-display text-2xl font-bold text-[#FFFDF1]">KOLI</span>
            <span className="font-display text-2xl font-light text-[#FF9644]">.</span>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-[#FFCE99] hover:text-white">
            <X size={20} />
          </button>
        </div>

        {/* Seller Info */}
        <div className="px-6 py-4 border-b border-[#3D2200]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FF9644] flex items-center justify-center">
              <span className="text-[#562F00] font-bold text-sm">TC</span>
            </div>
            <div className="min-w-0">
              <p className="text-[#FFFDF1] font-semibold text-sm truncate">TechHub Cebu</p>
              <p className="text-[#A07850] text-xs">{user?.email}</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          {navItems.map(item => (
            <Link
              key={item.to}
              to={item.to}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive(item.to, item.exact)
                  ? 'bg-[#FF9644] text-[#562F00]'
                  : 'text-[#FFCE99] hover:bg-[#3D2200] hover:text-[#FFFDF1]'
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Bottom */}
        <div className="px-4 pb-4 border-t border-[#3D2200] pt-4">
          <button
            onClick={() => { switchRole('customer'); navigate('/'); }}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#FFCE99] hover:bg-[#3D2200] hover:text-[#FFFDF1] transition-all w-full"
          >
            <LogOut size={18} />
            Exit Seller Mode
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-[#FFFDF1] border-b border-[#F0E4C8] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-[#562F00] hover:bg-[#FFF8E7]"
            >
              <Menu size={20} />
            </button>
            <h1 className="font-display text-xl font-bold text-[#562F00]">
              {navItems.find(n => isActive(n.to, n.exact))?.label || 'Seller Center'}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-xl text-[#562F00] hover:bg-[#FFF8E7] transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#FF9644]" />
            </button>
            <Link to="/" className="text-sm text-[#A07850] hover:text-[#562F00] transition-colors">
              View Store
            </Link>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto bg-[#FFFDF1] p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
