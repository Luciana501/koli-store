import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, ShoppingBag, PackageCheck, BarChart2, Settings, LogOut, Bell, Menu, X } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';

const navItems = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/sellers', label: 'Sellers', icon: ShoppingBag },
  { to: '/admin/products', label: 'Product Approval', icon: PackageCheck },
  { to: '/admin/reports', label: 'Reports', icon: BarChart2 },
];

interface AdminLayoutProps {
  children: React.ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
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
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#1A0F00] transform transition-transform duration-200 
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0 flex flex-col`}>
        
        {/* Logo */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#2D1A00]">
          <Link to="/">
            <span className="font-display text-2xl font-bold text-[#FFFDF1]">KOLI</span>
            <span className="font-display text-2xl font-light text-[#FF9644]"> Admin</span>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-[#FFCE99]">
            <X size={20} />
          </button>
        </div>

        <div className="px-6 py-4 border-b border-[#2D1A00]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FF9644] flex items-center justify-center">
              <span className="text-[#562F00] font-bold text-sm">A</span>
            </div>
            <div>
              <p className="text-[#FFFDF1] font-semibold text-sm">{user?.fullName}</p>
              <p className="text-[#A07850] text-xs">Administrator</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          {navItems.map(item => (
            <Link
              key={item.to}
              to={item.to}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive(item.to, item.exact)
                  ? 'bg-[#FF9644] text-[#562F00]'
                  : 'text-[#FFCE99] hover:bg-[#2D1A00] hover:text-[#FFFDF1]'
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="px-4 pb-4 border-t border-[#2D1A00] pt-4">
          <button
            onClick={() => { switchRole('customer'); navigate('/'); }}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#FFCE99] hover:bg-[#2D1A00] transition-all w-full"
          >
            <LogOut size={18} />
            Exit Admin Mode
          </button>
        </div>
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-[#FFFDF1] border-b border-[#F0E4C8] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg text-[#562F00] hover:bg-[#FFF8E7]">
              <Menu size={20} />
            </button>
            <h1 className="font-display text-xl font-bold text-[#562F00]">
              {navItems.find(n => isActive(n.to, n.exact))?.label || 'Admin Panel'}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-xl text-[#562F00] hover:bg-[#FFF8E7] relative">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto bg-[#FFFDF1] p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
