import React, { useState } from 'react';
import { Search, Bell, Sparkles, UserCheck, Check, ChevronDown, Menu } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useNotifications } from '../../contexts/NotificationContext';
import { UserRole } from '../../types';
import { ThemeToggle } from '../ui/ThemeToggle';
import { ProfileDropdown } from '../ui/ProfileDropdown';

interface TopHeaderProps {
  onOpenAIHub?: () => void;
  onOpenSearch?: () => void;
  onOpenNotifications?: () => void;
  onToggleMobileSidebar?: () => void;
  unreadCount?: number;
  title?: string;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  onOpenAIHub,
  onOpenSearch,
  onOpenNotifications,
  onToggleMobileSidebar,
  unreadCount: propUnreadCount,
  title
}) => {
  const { user, switchRole } = useAuth();
  const { unreadCount: contextUnreadCount, openDrawer } = useNotifications();
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);

  const displayUnreadCount = propUnreadCount !== undefined ? propUnreadCount : contextUnreadCount;
  const handleOpenNotifications = onOpenNotifications || openDrawer;

  const roles: UserRole[] = ['Administrator', 'Location Manager', 'Road Crew', 'Executive', 'Member'];

  return (
    <header className="h-16 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-900 sticky top-0 z-20 px-4 md:px-6 flex items-center justify-between">
      {/* Title & Mobile Hamburger */}
      <div className="flex items-center gap-3">
        {onToggleMobileSidebar && (
          <button
            onClick={onToggleMobileSidebar}
            className="md:hidden p-2 text-zinc-400 hover:text-white rounded-xl bg-zinc-900 border border-zinc-800"
            title="Toggle Menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}
        <h1 className="text-base md:text-lg font-bold font-heading text-white tracking-wide truncate max-w-[160px] sm:max-w-none">
          {title || 'Anderson Drive Club'}
        </h1>
      </div>

      {/* Global Search Bar (Triggers Command Palette) */}
      <div className="hidden md:flex items-center relative w-72 lg:w-96">
        <button
          onClick={onOpenSearch}
          type="button"
          className="w-full flex items-center justify-between pl-9 pr-3 py-1.5 bg-zinc-900/90 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded-xl text-xs text-zinc-400 transition-all text-left group"
        >
          <Search className="w-4 h-4 text-zinc-500 absolute left-3 pointer-events-none group-hover:text-zinc-300 transition-colors" />
          <span className="truncate">Search fleet, members, reservations...</span>
          <kbd className="hidden lg:inline-flex items-center gap-0.5 px-2 py-0.5 text-[10px] font-semibold text-zinc-400 bg-zinc-950 border border-zinc-800 rounded-md">
            <span>⌘K</span>
          </kbd>
        </button>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Mobile Search Icon */}
        <button
          onClick={onOpenSearch}
          className="md:hidden p-2 text-zinc-400 hover:text-white rounded-xl bg-zinc-900 border border-zinc-800"
          title="Search"
        >
          <Search className="w-4 h-4" />
        </button>

        {/* Theme Toggle Button */}
        <ThemeToggle showLabel variant="pill" className="hidden sm:flex" />

        {/* AI Hub Trigger */}
        <button
          onClick={onOpenAIHub}
          className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-red-950/30 border border-red-900/50 hover:bg-red-900/40 text-red-400 text-xs font-semibold rounded-xl transition-all"
        >
          <Sparkles className="w-3.5 h-3.5 text-red-500 animate-pulse" />
          <span className="hidden sm:inline">AI Hub</span>
        </button>

        {/* Role Switcher Dropdown */}
        <div className="relative hidden xl:block">
          <button
            onClick={() => setShowRoleDropdown(!showRoleDropdown)}
            className="flex items-center gap-2 px-2.5 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-xs font-medium text-zinc-300 transition-colors"
          >
            <UserCheck className="w-3.5 h-3.5 text-red-500" />
            <span>{user?.role || 'Switch Role'}</span>
            <ChevronDown className="w-3 h-3 text-zinc-500" />
          </button>

          {showRoleDropdown && (
            <div className="absolute right-0 mt-2 w-52 bg-zinc-950 border border-zinc-800 rounded-xl shadow-2xl py-1 z-50">
              <div className="px-3 py-1.5 border-b border-zinc-800/80 text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
                Simulate Access Role
              </div>
              {roles.map((r) => (
                <button
                  key={r}
                  onClick={() => {
                    switchRole(r);
                    setShowRoleDropdown(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-zinc-900 transition-colors ${
                    user?.role === r ? 'text-red-400 font-semibold bg-zinc-900/50' : 'text-zinc-300'
                  }`}
                >
                  <span>{r}</span>
                  {user?.role === r && <Check className="w-3.5 h-3.5 text-red-500" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notification Bell (Opens Notification Drawer) */}
        <button
          onClick={handleOpenNotifications}
          className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors relative"
          title="Notifications"
        >
          <Bell className="w-4 h-4" />
          {displayUnreadCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white ring-2 ring-zinc-950">
              {displayUnreadCount}
            </span>
          )}
        </button>

        {/* Profile Dropdown */}
        <ProfileDropdown onOpenNotifications={onOpenNotifications} />
      </div>
    </header>
  );
};
