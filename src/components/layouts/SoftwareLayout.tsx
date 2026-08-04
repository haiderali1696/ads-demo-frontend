import React, { useState } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopHeader } from './TopHeader';
import { CommandPalette } from '../ui/CommandPalette';
import { NotificationDrawer } from '../ui/NotificationDrawer';
import { AIAssistantDrawer } from '../ui/AIAssistantDrawer';
import { Breadcrumbs } from '../ui/Breadcrumbs';
import { NewReservationModal } from '../reservations/NewReservationModal';
import { LayoutDashboard, Car, CalendarDays, Users, User, X } from 'lucide-react';

export const SoftwareLayout: React.FC = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isAIHubOpen, setIsAIHubOpen] = useState(false);
  const [isNewReservationOpen, setIsNewReservationOpen] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [unreadNotificationCount, setUnreadNotificationCount] = useState(3);
  const location = useLocation();

  const getPageTitle = () => {
    const path = location.pathname;
    if (path.includes('/dashboard')) return 'Executive Dashboard';
    if (path.includes('/fleet')) return 'Fleet Management';
    if (path.includes('/reservations')) return 'Reservations Timeline';
    if (path.includes('/members')) return 'Club Members Roster';
    if (path.includes('/operations')) return 'Operations & Telemetry';
    if (path.includes('/analytics')) return 'Analytics & Revenue';
    if (path.includes('/administration')) return 'System Administration';
    if (path.includes('/settings')) return 'Workspace Settings';
    if (path.includes('/profile')) return 'Member Dossier & Profile';
    return 'Anderson Drive Club';
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex font-sans">
      {/* Desktop Sidebar */}
      <div className="hidden md:block">
        <Sidebar
          onOpenAIHub={() => setIsAIHubOpen(true)}
          onOpenNewReservation={() => setIsNewReservationOpen(true)}
        />
      </div>

      {/* Mobile Sidebar Overlay Drawer */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <div className="relative w-72 max-w-[80vw] bg-zinc-950 border-r border-zinc-900 h-full z-10 overflow-y-auto flex flex-col">
            <div className="p-4 border-b border-zinc-900 flex items-center justify-between">
              <span className="text-xs font-bold text-white uppercase tracking-wider">Navigation</span>
              <button
                onClick={() => setMobileSidebarOpen(false)}
                className="p-1.5 text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <Sidebar
              onOpenAIHub={() => {
                setMobileSidebarOpen(false);
                setIsAIHubOpen(true);
              }}
              onOpenNewReservation={() => {
                setMobileSidebarOpen(false);
                setIsNewReservationOpen(true);
              }}
            />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 md:pl-64 flex flex-col min-w-0 pb-16 md:pb-0">
        <TopHeader
          title={getPageTitle()}
          unreadCount={unreadNotificationCount}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenNotifications={() => setIsNotificationsOpen(true)}
          onOpenAIHub={() => setIsAIHubOpen(true)}
          onToggleMobileSidebar={() => setMobileSidebarOpen(true)}
        />

        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto">
          {/* Breadcrumbs Navigation */}
          <div className="mb-4">
            <Breadcrumbs />
          </div>

          <Outlet />
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-zinc-950/95 backdrop-blur-md border-t border-zinc-900 flex items-center justify-around z-40 px-2 text-[10px]">
        <NavLink
          to="/app/dashboard"
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 ${isActive ? 'text-red-500 font-bold' : 'text-zinc-400'}`
          }
        >
          <LayoutDashboard className="w-5 h-5" />
          <span>Dashboard</span>
        </NavLink>
        <NavLink
          to="/app/fleet"
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 ${isActive ? 'text-red-500 font-bold' : 'text-zinc-400'}`
          }
        >
          <Car className="w-5 h-5" />
          <span>Fleet</span>
        </NavLink>
        <NavLink
          to="/app/reservations"
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 ${isActive ? 'text-red-500 font-bold' : 'text-zinc-400'}`
          }
        >
          <CalendarDays className="w-5 h-5" />
          <span>Bookings</span>
        </NavLink>
        <NavLink
          to="/app/members"
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 ${isActive ? 'text-red-500 font-bold' : 'text-zinc-400'}`
          }
        >
          <Users className="w-5 h-5" />
          <span>Members</span>
        </NavLink>
        <NavLink
          to="/app/profile"
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 ${isActive ? 'text-red-500 font-bold' : 'text-zinc-400'}`
          }
        >
          <User className="w-5 h-5" />
          <span>Profile</span>
        </NavLink>
      </div>

      {/* Overlays & Drawers */}
      <CommandPalette isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <NotificationDrawer
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        onNotificationCountChange={(count) => setUnreadNotificationCount(count)}
      />
      <AIAssistantDrawer isOpen={isAIHubOpen} onClose={() => setIsAIHubOpen(false)} />
      <NewReservationModal
        isOpen={isNewReservationOpen}
        onClose={() => setIsNewReservationOpen(false)}
      />
    </div>
  );
};
