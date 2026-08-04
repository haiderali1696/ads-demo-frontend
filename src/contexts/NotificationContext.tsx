import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ADCNotification } from '../types';
import { notificationService } from '../services/notificationService';

interface NotificationContextType {
  notifications: ADCNotification[];
  unreadCount: number;
  isOpen: boolean;
  loading: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
  markAsRead: (id: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  clearAll: () => Promise<void>;
  addNotification: (
    notif: Omit<ADCNotification, 'id' | 'timestamp' | 'read'> & { id?: string; timestamp?: string }
  ) => Promise<ADCNotification>;
  simulateRealTimeAlert: (category?: 'reservation' | 'maintenance' | 'vehicle' | 'member' | 'system') => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

const SAMPLE_ALERTS = [
  {
    type: 'reservation' as const,
    title: 'Reservation Approved',
    message: 'Your booking for 2024 Ferrari SF90 Stradale (#RES-8842) has been approved by Logistics.',
    actionUrl: '/app/reservations'
  },
  {
    type: 'maintenance' as const,
    title: 'Telemetry Warning: Low PSI',
    message: 'McLaren 720S Spider (VIN #ADC-9921) rear-left tire pressure at 28 PSI (Optimal: 32 PSI).',
    actionUrl: '/app/operations'
  },
  {
    type: 'vehicle' as const,
    title: 'Vehicle Ready for Dispatch',
    message: '2023 Porsche 911 GT3 RS has completed detailing and is staged at Bay 3.',
    actionUrl: '/app/fleet'
  },
  {
    type: 'member' as const,
    title: 'Tier Level Upgrade',
    message: 'Member Marcus Vance has unlocked Founder Founder Tier with +1,200 points balance.',
    actionUrl: '/app/members'
  },
  {
    type: 'system' as const,
    title: 'Automated OBD-II Scan Completed',
    message: 'All 12 active fleet supercars passed encrypted CAN-bus system check with 0 critical faults.',
    actionUrl: '/app/operations'
  }
];

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<ADCNotification[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load initial notifications
  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const data = await notificationService.getNotifications();
      setNotifications(data);
    } catch (err) {
      console.error('Failed to load notifications from service', err);
    } finally {
      setLoading(false);
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const openDrawer = () => setIsOpen(true);
  const closeDrawer = () => setIsOpen(false);
  const toggleDrawer = () => setIsOpen((prev) => !prev);

  const markAsRead = async (id: string) => {
    try {
      const updated = await notificationService.markAsRead(id);
      setNotifications(updated);
    } catch (err) {
      console.error('Failed to mark notification as read', err);
      // Fallback local update
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, read: true } : n))
      );
    }
  };

  const markAllAsRead = async () => {
    try {
      const updated = await notificationService.markAllAsRead();
      setNotifications(updated);
    } catch (err) {
      console.error('Failed to mark all as read', err);
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    }
  };

  const clearAll = async () => {
    try {
      const updated = await notificationService.clearAll();
      setNotifications(updated);
    } catch (err) {
      console.error('Failed to clear notifications', err);
      setNotifications([]);
    }
  };

  const addNotification = async (
    notif: Omit<ADCNotification, 'id' | 'timestamp' | 'read'> & { id?: string; timestamp?: string }
  ): Promise<ADCNotification> => {
    const newNotif: ADCNotification = {
      id: notif.id || `notif-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp: notif.timestamp || 'Just now',
      read: false,
      ...notif
    };

    const updated = [newNotif, ...notifications];
    setNotifications(updated);

    try {
      await notificationService.addNotification(notif);
    } catch (err) {
      console.error('Failed to persist new notification', err);
    }

    return newNotif;
  };

  const simulateRealTimeAlert = (category?: 'reservation' | 'maintenance' | 'vehicle' | 'member' | 'system') => {
    const pool = category
      ? SAMPLE_ALERTS.filter((a) => a.type === category)
      : SAMPLE_ALERTS;
    const alert = pool[Math.floor(Math.random() * pool.length)] || SAMPLE_ALERTS[0];

    addNotification({
      type: alert.type,
      title: `[LIVE] ${alert.title}`,
      message: alert.message,
      actionUrl: alert.actionUrl
    });
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        isOpen,
        loading,
        openDrawer,
        closeDrawer,
        toggleDrawer,
        markAsRead,
        markAllAsRead,
        clearAll,
        addNotification,
        simulateRealTimeAlert
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = (): NotificationContextType => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};
