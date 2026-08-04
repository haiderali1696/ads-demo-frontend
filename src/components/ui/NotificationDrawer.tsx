import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  X,
  CheckCheck,
  Trash2,
  Calendar,
  Car,
  Wrench,
  Users,
  ShieldCheck,
  ArrowRight,
  PlusCircle
} from 'lucide-react';
import { useNotifications } from '../../contexts/NotificationContext';
import { ADCNotification } from '../../types';

interface NotificationDrawerProps {
  isOpen?: boolean;
  onClose?: () => void;
  onNotificationCountChange?: (count: number) => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({
  isOpen: propsIsOpen,
  onClose: propsOnClose,
  onNotificationCountChange
}) => {
  const {
    notifications,
    unreadCount,
    isOpen: contextIsOpen,
    closeDrawer,
    loading,
    markAsRead,
    markAllAsRead,
    clearAll,
    simulateRealTimeAlert
  } = useNotifications();

  const navigate = useNavigate();

  const isDrawerOpen = propsIsOpen !== undefined ? propsIsOpen : contextIsOpen;
  const handleClose = propsOnClose || closeDrawer;

  React.useEffect(() => {
    if (onNotificationCountChange) {
      onNotificationCountChange(unreadCount);
    }
  }, [unreadCount, onNotificationCountChange]);

  if (!isDrawerOpen) return null;

  const handleNotificationClick = (notif: ADCNotification) => {
    markAsRead(notif.id);
    if (notif.actionUrl) {
      handleClose();
      navigate(notif.actionUrl);
    }
  };

  const getIcon = (type: ADCNotification['type']) => {
    switch (type) {
      case 'reservation':
        return <Calendar className="w-4 h-4 text-emerald-400" />;
      case 'vehicle':
        return <Car className="w-4 h-4 text-red-400" />;
      case 'maintenance':
        return <Wrench className="w-4 h-4 text-amber-400" />;
      case 'member':
        return <Users className="w-4 h-4 text-blue-400" />;
      default:
        return <ShieldCheck className="w-4 h-4 text-purple-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="absolute inset-0" onClick={handleClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-zinc-950 border-l border-zinc-800 shadow-2xl flex flex-col z-10">
          {/* Header */}
          <div className="p-4 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/60">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-red-600/10 border border-red-500/20 rounded-xl text-red-500">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-semibold text-white text-sm">Notifications</h3>
                <p className="text-[11px] text-zinc-400">
                  {unreadCount > 0 ? `${unreadCount} unread alert${unreadCount > 1 ? 's' : ''}` : 'All caught up'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => simulateRealTimeAlert()}
                className="p-1.5 text-xs text-red-400 hover:text-red-300 hover:bg-zinc-800/80 rounded-lg flex items-center gap-1 transition-colors"
                title="Simulate Real-Time Alert"
              >
                <PlusCircle className="w-4 h-4" />
                <span className="hidden sm:inline text-[11px] font-medium">Test Alert</span>
              </button>

              {unreadCount > 0 && (
                <button
                  onClick={() => markAllAsRead()}
                  className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg text-xs"
                  title="Mark all as read"
                >
                  <CheckCheck className="w-4 h-4" />
                </button>
              )}

              {notifications.length > 0 && (
                <button
                  onClick={() => clearAll()}
                  className="p-1.5 text-zinc-400 hover:text-red-400 hover:bg-zinc-800 rounded-lg text-xs"
                  title="Clear all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}

              <button
                onClick={handleClose}
                className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg text-xs"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {loading ? (
              <div className="p-8 text-center text-zinc-500 text-xs">Loading alerts...</div>
            ) : notifications.length === 0 ? (
              <div className="py-16 text-center text-zinc-500 text-xs">
                <Bell className="w-8 h-8 mx-auto mb-2 text-zinc-700" />
                No notifications right now
              </div>
            ) : (
              notifications.map((notif) => (
                <div
                  key={notif.id}
                  onClick={() => handleNotificationClick(notif)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer relative ${
                    !notif.read
                      ? 'bg-zinc-900/90 border-zinc-700/60 shadow-sm'
                      : 'bg-zinc-900/30 border-zinc-800/50 opacity-75 hover:opacity-100'
                  }`}
                >
                  {!notif.read && (
                    <span className="absolute top-3 right-3 w-2 h-2 rounded-full bg-red-500 ring-4 ring-red-500/20" />
                  )}

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-zinc-950 border border-zinc-800 shrink-0 mt-0.5">
                      {getIcon(notif.type)}
                    </div>

                    <div className="flex-1 min-w-0 pr-4">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-semibold text-zinc-100">{notif.title}</span>
                        <span className="text-[10px] text-zinc-500 font-mono">{notif.timestamp}</span>
                      </div>
                      <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">{notif.message}</p>
                      {notif.actionUrl && (
                        <div className="mt-2 text-[11px] font-medium text-red-400 flex items-center gap-1 hover:underline">
                          <span>View Details</span>
                          <ArrowRight className="w-3 h-3" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="p-3 border-t border-zinc-800 bg-zinc-900/60 flex items-center justify-between">
            <span className="text-[11px] text-zinc-400">Live Executive Telemetry Stream</span>
            <button
              onClick={() => simulateRealTimeAlert('maintenance')}
              className="text-[11px] text-amber-400 hover:underline font-mono"
            >
              + Trigger Telemetry Event
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
