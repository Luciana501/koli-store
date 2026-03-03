import { useState } from 'react';
import { Camera, User, Mail, Phone, MapPin, Package } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useAuthStore } from '@/store/authStore';
import { toast } from 'sonner';

export default function ProfilePage() {
  const { user } = useAuthStore();
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [email, setEmail] = useState(user?.email || '');

  const handleSave = () => {
    toast.success('Profile updated successfully!');
  };

  return (
    <div className="min-h-screen bg-[#FFFDF1]">
      <Navbar />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="font-display text-3xl font-bold text-[#562F00] mb-8">My Profile</h1>

        <div className="bg-[#FFF8E7] rounded-2xl p-6 shadow-[0_2px_12px_rgba(86,47,0,0.08)] mb-6">
          {/* Avatar */}
          <div className="flex items-center gap-6 mb-6 pb-6 border-b border-[#F0E4C8]">
            <div className="relative">
              {user?.avatarUrl ? (
                <img src={user.avatarUrl} alt={user.fullName} className="w-20 h-20 rounded-2xl object-cover" />
              ) : (
                <div className="w-20 h-20 rounded-2xl bg-[#FFCE99] flex items-center justify-center">
                  <User size={32} className="text-[#562F00]" />
                </div>
              )}
              <button className="absolute -bottom-2 -right-2 p-1.5 rounded-full bg-[#FF9644] text-[#562F00] hover:bg-[#E07A28] transition-colors shadow-sm">
                <Camera size={14} />
              </button>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-[#562F00]">{user?.fullName}</h2>
              <p className="text-[#A07850] text-sm">{user?.email}</p>
              <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-[#FFCE99] text-[#562F00] text-xs font-semibold capitalize">
                {user?.role}
              </span>
            </div>
          </div>

          {/* Form */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-[#562F00] mb-1.5">Full Name</label>
              <div className="relative">
                <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A07850]" />
                <input
                  type="text"
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#F0E4C8] bg-[#FFFDF1] text-[#562F00] focus:outline-none focus:ring-2 focus:ring-[#FF9644]"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#562F00] mb-1.5">Email Address</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A07850]" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#F0E4C8] bg-[#FFFDF1] text-[#562F00] focus:outline-none focus:ring-2 focus:ring-[#FF9644]"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#562F00] mb-1.5">Phone Number</label>
              <div className="relative">
                <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A07850]" />
                <input
                  type="tel"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#F0E4C8] bg-[#FFFDF1] text-[#562F00] focus:outline-none focus:ring-2 focus:ring-[#FF9644]"
                />
              </div>
            </div>
          </div>

          <button
            onClick={handleSave}
            className="mt-6 px-6 py-3 rounded-xl bg-[#FF9644] text-[#562F00] font-semibold hover:bg-[#E07A28] transition-all active:scale-95"
          >
            Save Changes
          </button>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-2 gap-4">
          <a href="/orders" className="bg-[#FFF8E7] rounded-2xl p-5 shadow-[0_2px_12px_rgba(86,47,0,0.08)] hover:shadow-[0_8px_32px_rgba(86,47,0,0.14)] hover:-translate-y-0.5 transition-all cursor-pointer">
            <Package size={24} className="text-[#FF9644] mb-3" />
            <p className="font-semibold text-[#562F00]">My Orders</p>
            <p className="text-[#A07850] text-sm mt-0.5">Track your orders</p>
          </a>
          <a href="/wishlist" className="bg-[#FFF8E7] rounded-2xl p-5 shadow-[0_2px_12px_rgba(86,47,0,0.08)] hover:shadow-[0_8px_32px_rgba(86,47,0,0.14)] hover:-translate-y-0.5 transition-all cursor-pointer">
            <MapPin size={24} className="text-[#FF9644] mb-3" />
            <p className="font-semibold text-[#562F00]">Saved Addresses</p>
            <p className="text-[#A07850] text-sm mt-0.5">Manage delivery addresses</p>
          </a>
        </div>
      </div>

      <Footer />
    </div>
  );
}
