import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Settings, Bell, LogOut, ChevronDown, ShieldCheck, Sun, Moon } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../contexts/ThemeContext';

interface ProfileDropdownProps {
  onOpenNotifications?: () => void;
}

export const ProfileDropdown: React.FC<ProfileDropdownProps> = ({ onOpenNotifications }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/login');
  };

  const isLight = theme === 'light';

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 p-1.5 rounded-xl border border-zinc-800 hover:border-zinc-700 bg-zinc-900/60 transition-all hover:bg-zinc-800/80 text-left"
      >
        <div className="relative">
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
            alt={user?.name || 'User'}
            className="w-8 h-8 rounded-lg object-cover ring-1 ring-red-500/30"
          />
          <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-zinc-950" />
        </div>
        <div className="hidden md:block pr-1">
          <div className="text-xs font-semibold text-white leading-tight">{user?.name || 'Alistair Crawford'}</div>
          <div className="text-[10px] text-zinc-400 font-mono flex items-center gap-1">
            <ShieldCheck className="w-2.5 h-2.5 text-red-500" />
            <span>{user?.role || 'Concierge Manager'}</span>
          </div>
        </div>
        <ChevronDown className={`w-3.5 h-3.5 text-zinc-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-60 bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden z-50 animate-fadeIn divide-y divide-zinc-900">
          {/* User Header Info */}
          <div className="p-3.5 bg-zinc-900/60">
            <p className="text-xs font-semibold text-white">{user?.name || 'Alistair Crawford'}</p>
            <p className="text-[11px] text-zinc-400 truncate">{user?.email || 'alistair@andersondriveclub.com'}</p>
            <div className="mt-2 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-red-600/10 border border-red-500/20 text-[10px] font-semibold text-red-400 uppercase tracking-wider">
              <span>{user?.role || 'FULL ACCESS ADMIN'}</span>
            </div>
          </div>

          {/* Quick Menu Options */}
          <div className="p-1.5 space-y-0.5">
            <Link
              to="/app/profile"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-zinc-300 hover:text-white hover:bg-zinc-900 transition-colors"
            >
              <User className="w-4 h-4 text-zinc-400" />
              <span>My Profile</span>
            </Link>

            <Link
              to="/app/settings"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-zinc-300 hover:text-white hover:bg-zinc-900 transition-colors"
            >
              <Settings className="w-4 h-4 text-zinc-400" />
              <span>Settings & Preferences</span>
            </Link>

            {onOpenNotifications && (
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenNotifications();
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-zinc-300 hover:text-white hover:bg-zinc-900 transition-colors text-left"
              >
                <div className="flex items-center gap-2.5">
                  <Bell className="w-4 h-4 text-zinc-400" />
                  <span>Notifications</span>
                </div>
                <span className="w-2 h-2 rounded-full bg-red-500" />
              </button>
            )}

            <button
              onClick={() => {
                toggleTheme();
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-zinc-300 hover:text-white hover:bg-zinc-900 transition-colors text-left"
            >
              <div className="flex items-center gap-2.5">
                {isLight ? (
                  <Sun className="w-4 h-4 text-amber-500" />
                ) : (
                  <Moon className="w-4 h-4 text-zinc-400" />
                )}
                <span>Theme ({isLight ? 'White' : 'Dark'})</span>
              </div>
              <span className="text-[10px] font-semibold text-zinc-500 uppercase font-mono">
                {isLight ? 'LIGHT' : 'DARK'}
              </span>
            </button>
          </div>

          {/* Logout */}
          <div className="p-1.5">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors text-left"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
