import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ADCLogo } from '../../components/ui/ADCLogo';
import { useAuth } from '../../hooks/useAuth';
import { DEMO_ACCOUNTS } from '../../constants/mockData';
import { UserRole } from '../../types';
import { Mail, Lock, Eye, EyeOff, ShieldCheck, Car, Star, Headset, ArrowRight } from 'lucide-react';
import { useToast } from '../../contexts/ToastContext';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login, loginAsRole } = useAuth();
  const { showToast } = useToast();
  const [email, setEmail] = useState('executive@andersondriveclub.com');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email);
      showToast('Authenticated Successfully', 'Welcome back to Anderson Drive Club.');
      navigate('/app/dashboard');
    } catch {
      showToast('Authentication Error', 'Invalid credentials.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoRoleSelect = async (role: UserRole) => {
    setLoading(true);
    try {
      await loginAsRole(role);
      showToast('Demo Persona Activated', `Switched to ${role} session.`);
      navigate('/app/dashboard');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col md:flex-row">
      {/* Left Brand Showcase Panel */}
      <div className="w-full md:w-1/2 bg-gradient-to-br from-zinc-950 via-black to-red-950/40 p-8 md:p-16 flex flex-col justify-between border-b md:border-b-0 md:border-r border-zinc-900 relative overflow-hidden">
        <div className="relative z-10">
          <ADCLogo size="lg" variant="dark" />
        </div>

        <div className="my-12 md:my-auto relative z-10 space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl md:text-5xl font-extrabold font-heading tracking-tight text-white uppercase leading-tight">
              PREMIUM VEHICLES.<br />
              <span className="text-red-600">EXCLUSIVE MEMBERSHIP.</span>
            </h2>
            <p className="text-sm md:text-base text-zinc-400 max-w-md font-light leading-relaxed">
              Anderson Drive Club offers a new way to experience luxury and performance without ownership constraints.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 pt-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800 text-red-500">
                <Car className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <p className="font-bold uppercase tracking-wider text-white">LUXURY FLEET</p>
                <p className="text-zinc-500">Tier-1 Supercars</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800 text-red-500">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <p className="font-bold uppercase tracking-wider text-white">FLEXIBLE ACCESS</p>
                <p className="text-zinc-500">Zero Ownership Friction</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800 text-red-500">
                <Star className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <p className="font-bold uppercase tracking-wider text-white">EXCLUSIVE EXPERIENCES</p>
                <p className="text-zinc-500">Private Track Days</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800 text-red-500">
                <Headset className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <p className="font-bold uppercase tracking-wider text-white">PREMIUM SUPPORT</p>
                <p className="text-zinc-500">24/7 White-Glove Concierge</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs text-zinc-600">
          <p>© {new Date().getFullYear()} Anderson Drive Club. Encrypted Portal v2.4</p>
        </div>
      </div>

      {/* Right Login Form Panel */}
      <div className="w-full md:w-1/2 bg-zinc-950 p-8 md:p-16 flex flex-col justify-center max-w-xl mx-auto">
        <div className="space-y-8">
          <div className="text-center md:text-left space-y-2">
            <h2 className="text-2xl md:text-3xl font-bold font-heading text-white">Welcome Back</h2>
            <p className="text-xs text-zinc-400">Sign in to access your luxury garage and portal account.</p>
          </div>

          <form onSubmit={handleSignIn} className="space-y-5 text-xs">
            <div>
              <label className="block text-zinc-400 font-semibold mb-1.5 uppercase tracking-wider">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3.5 pointer-events-none" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-red-600 transition-colors"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-zinc-400 font-semibold uppercase tracking-wider">Password</label>
                <a href="#forgot" onClick={(e) => { e.preventDefault(); showToast('Reset Request Sent', 'Check your email inbox.'); }} className="text-red-500 hover:underline">Forgot Password?</a>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3.5 pointer-events-none" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-200 focus:outline-none focus:border-red-600 transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-zinc-500 hover:text-zinc-300"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-4 bg-black hover:bg-zinc-900 border border-zinc-700 font-bold uppercase tracking-widest text-xs text-white rounded-xl shadow-xl transition-all flex items-center justify-center gap-2"
            >
              <span>{loading ? 'Authenticating...' : 'SIGN IN'}</span>
              <ArrowRight className="w-4 h-4 text-red-500" />
            </button>
          </form>

          {/* Quick Demo Accounts Trigger */}
          <div className="pt-6 border-t border-zinc-900 space-y-3">
            <div className="text-center text-[10px] uppercase font-bold tracking-widest text-zinc-500">
              OR Instant Demo Accounts
            </div>

            <div className="grid grid-cols-2 gap-2">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.role}
                  onClick={() => handleDemoRoleSelect(acc.role)}
                  className="p-3 bg-zinc-900/60 hover:bg-zinc-900 border border-zinc-800 hover:border-red-600/60 rounded-xl text-left transition-all group"
                >
                  <p className="font-bold text-xs text-white group-hover:text-red-400 uppercase tracking-wider">{acc.title}</p>
                  <p className="text-[10px] text-zinc-500 truncate mt-0.5">{acc.email}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
