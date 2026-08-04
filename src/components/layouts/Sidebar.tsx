import React from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Car,
  CalendarDays,
  Users,
  Wrench,
  BarChart3,
  ShieldCheck,
  User,
  Settings,
  PlusCircle,
  LogOut,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { ADCLogo } from '../ui/ADCLogo';
import { useAuth } from '../../hooks/useAuth';

interface SidebarProps {
  onOpenNewReservation?: () => void;
  onOpenAIHub?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onOpenNewReservation, onOpenAIHub }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navItems = [
    { label: 'Dashboard', path: '/app/dashboard', icon: LayoutDashboard },
    { label: 'Fleet Management', path: '/app/fleet', icon: Car },
    { label: 'Reservations', path: '/app/reservations', icon: CalendarDays },
    { label: 'Member Roster', path: '/app/members', icon: Users },
    { label: 'Operations Center', path: '/app/operations', icon: Wrench },
    { label: 'Analytics & Reports', path: '/app/analytics', icon: BarChart3 },
    { label: 'Administration', path: '/app/administration', icon: ShieldCheck },
    { label: 'Workspace Settings', path: '/app/settings', icon: Settings },
    { label: 'My Profile', path: '/app/profile', icon: User }
  ];

  return (
    <aside className="w-64 bg-black text-zinc-300 flex flex-col h-screen fixed left-0 top-0 border-r border-zinc-900 z-30 select-none">
      {/* Brand Header */}
      <div className="p-5 border-b border-zinc-900/80 flex flex-col gap-2">
        <NavLink to="/app/dashboard" className="block focus:outline-none">
          <ADCLogo size="md" variant="dark" />
        </NavLink>
        {user && (
          <div className="mt-2 flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-zinc-900/80 border border-zinc-800/60">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-medium text-zinc-300">{user.role} View</span>
          </div>
        )}
      </div>

      {/* Quick Action Button */}
      <div className="p-4 gap-2 flex flex-col">
        <button
          onClick={onOpenNewReservation}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-semibold text-xs tracking-wider uppercase rounded-xl shadow-lg shadow-red-950/40 transition-all active:scale-[0.98]"
        >
          <PlusCircle className="w-4 h-4" />
          <span>New Reservation</span>
        </button>

        <button
          onClick={onOpenAIHub}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800/80 rounded-xl text-xs font-medium transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5 text-red-500" />
          <span>ADC AI Intelligence</span>
        </button>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname.startsWith(item.path);

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                isActive
                  ? 'bg-zinc-900 text-white font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/50'
              }`}
            >
              {isActive && (
                <div className="absolute left-0 top-2 bottom-2 w-1 bg-red-600 rounded-r-full" />
              )}
              <Icon className={`w-4 h-4 ${isActive ? 'text-red-500' : 'text-zinc-500'}`} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer / Website Link & Logout */}
      <div className="p-4 border-t border-zinc-900 space-y-2">
        <NavLink
          to="/"
          target="_blank"
          className="flex items-center justify-between px-3 py-2 text-xs text-zinc-500 hover:text-zinc-300 transition-colors rounded-lg hover:bg-zinc-900"
        >
          <span>Marketing Site</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </NavLink>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-zinc-400 hover:text-red-400 hover:bg-red-950/20 rounded-lg transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};
