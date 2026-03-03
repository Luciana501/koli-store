import { useState } from 'react';
import { Search, CheckCircle, XCircle, MoreHorizontal } from 'lucide-react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { OrderStatusBadge } from '@/components/shared/OrderStatusBadge';
import { mockUsers } from '@/data/mockData';
import { formatDate } from '@/utils/format';
import { User } from '@/types';
import { toast } from 'sonner';

export default function UserManagement() {
  const [search, setSearch] = useState('');
  const [users, setUsers] = useState<(User & { isActive: boolean })[]>(
    mockUsers.map(u => ({ ...u, isActive: true }))
  );

  // Add more mock users
  const allUsers = [
    ...users,
    { id: 'u4', email: 'juan@email.com', fullName: 'Juan Dela Cruz', role: 'customer' as const, isVerified: true, isActive: true, createdAt: '2024-01-05' },
    { id: 'u5', email: 'ana@email.com', fullName: 'Ana Santos', role: 'seller' as const, isVerified: false, isActive: true, createdAt: '2024-01-10' },
    { id: 'u6', email: 'pedro@email.com', fullName: 'Pedro Garcia', role: 'customer' as const, isVerified: true, isActive: false, createdAt: '2024-01-15' },
  ];

  const filtered = allUsers.filter(u => 
    !search || u.fullName.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
  );

  const toggleStatus = (id: string) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, isActive: !u.isActive } : u));
    toast.success('User status updated');
  };

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#562F00]">User Management</h2>
          <p className="text-[#A07850] text-sm">{allUsers.length} total users</p>
        </div>
      </div>

      <div className="bg-[#FFF8E7] rounded-2xl p-4 shadow-[0_2px_12px_rgba(86,47,0,0.08)] mb-5">
        <div className="relative max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A07850]" />
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-[#F0E4C8] bg-[#FFFDF1] text-[#562F00] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF9644]"
          />
        </div>
      </div>

      <div className="bg-[#FFF8E7] rounded-2xl shadow-[0_2px_12px_rgba(86,47,0,0.08)] overflow-hidden">
        <table className="w-full text-sm">
          <thead className="border-b border-[#F0E4C8]">
            <tr>
              {['User', 'Role', 'Verified', 'Status', 'Joined', 'Actions'].map(h => (
                <th key={h} className="text-left py-4 px-4 text-[#A07850] font-semibold text-xs uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(user => (
              <tr key={user.id} className="border-b border-[#F0E4C8] hover:bg-[#FFFDF1] transition-colors">
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#FFCE99] flex items-center justify-center flex-shrink-0">
                      <span className="text-[#562F00] font-bold text-sm">{user.fullName[0]}</span>
                    </div>
                    <div>
                      <p className="font-medium text-[#562F00]">{user.fullName}</p>
                      <p className="text-[#A07850] text-xs">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    user.role === 'admin' ? 'bg-purple-100 text-purple-700' :
                    user.role === 'seller' ? 'bg-[#FFCE99] text-[#562F00]' :
                    'bg-[#FFF8E7] text-[#A07850]'
                  }`}>
                    {user.role}
                  </span>
                </td>
                <td className="py-4 px-4">
                  {user.isVerified ? (
                    <CheckCircle size={18} className="text-green-500" />
                  ) : (
                    <XCircle size={18} className="text-[#A07850]" />
                  )}
                </td>
                <td className="py-4 px-4">
                  <OrderStatusBadge status={user.isActive ? 'active' : 'rejected'} />
                </td>
                <td className="py-4 px-4 text-[#A07850]">{formatDate(user.createdAt)}</td>
                <td className="py-4 px-4">
                  <button
                    onClick={() => toggleStatus(user.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      user.isActive
                        ? 'bg-red-100 text-red-600 hover:bg-red-200'
                        : 'bg-green-100 text-green-600 hover:bg-green-200'
                    }`}
                  >
                    {user.isActive ? 'Deactivate' : 'Activate'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
