import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { toast } from 'sonner';

export default function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore(s => s.login);
  const [email, setEmail] = useState('customer@koli.ph');
  const [password, setPassword] = useState('password');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const success = await login(email, password);
    setLoading(false);
    if (success) {
      toast.success('Welcome back!');
      navigate('/');
    } else {
      toast.error('Invalid email or password');
    }
  };

  const quickLogin = (role: 'customer' | 'seller' | 'admin') => {
    const emails = { customer: 'customer@koli.ph', seller: 'seller@koli.ph', admin: 'admin@koli.ph' };
    setEmail(emails[role]);
    setPassword('password');
  };

  return (
    <div className="min-h-screen bg-[#FFFDF1] flex">
      {/* Left: Form */}
      <div className="flex-1 flex flex-col justify-center px-8 sm:px-16 max-w-xl">
        <div className="mb-8">
          <Link to="/">
            <span className="font-display text-3xl font-bold text-[#562F00]">KOLI</span>
            <span className="font-display text-3xl font-light text-[#FF9644]">.</span>
          </Link>
        </div>

        <h1 className="font-display text-4xl font-bold text-[#562F00] mb-2">Welcome back</h1>
        <p className="text-[#A07850] mb-8">Sign in to your KOLI account</p>

        {/* Quick Login Buttons */}
        <div className="grid grid-cols-3 gap-2 mb-6">
          {(['customer', 'seller', 'admin'] as const).map(role => (
            <button
              key={role}
              type="button"
              onClick={() => quickLogin(role)}
              className="py-2 px-3 rounded-lg border border-[#F0E4C8] text-[#562F00] text-xs font-medium hover:bg-[#FFCE99] transition-colors capitalize"
            >
              {role === 'customer' ? '🛍️' : role === 'seller' ? '🏪' : '⚙️'} {role}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#562F00] mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl border border-[#F0E4C8] bg-[#FFF8E7] text-[#562F00] focus:outline-none focus:ring-2 focus:ring-[#FF9644]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#562F00] mb-1.5">Password</label>
            <div className="relative">
              <input
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl border border-[#F0E4C8] bg-[#FFF8E7] text-[#562F00] focus:outline-none focus:ring-2 focus:ring-[#FF9644] pr-12"
              />
              <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A07850]">
                {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <div className="flex justify-end mt-1">
              <a href="#" className="text-xs text-[#FF9644] hover:underline">Forgot password?</a>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-[#FF9644] text-[#562F00] font-semibold hover:bg-[#E07A28] transition-all active:scale-95 disabled:opacity-60"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="text-center text-sm text-[#A07850] mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="text-[#FF9644] font-medium hover:underline">Create one</Link>
        </p>
      </div>

      {/* Right: Visual */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1000&q=80"
          alt="Shopping"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#562F00]/30 to-[#562F00]/60 flex items-center p-12">
          <div>
            <h2 className="font-display text-5xl font-bold text-white mb-4">Shop with confidence</h2>
            <p className="text-white/80 text-lg">Thousands of verified products from trusted Filipino sellers.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
