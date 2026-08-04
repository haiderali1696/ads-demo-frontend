import { apiClient } from './apiClient';
import { API_CONFIG } from '../config/api';
import { ADCNotification } from '../types';

const INITIAL_NOTIFICATIONS: ADCNotification[] = [
  {
    id: 'notif-1',
    title: 'Reservation Approved',
    message: 'Lord Alistair Crawford’s reservation for Ferrari SF90 Stradale has been approved.',
    timestamp: '10 min ago',
    type: 'reservation',
    read: false,
    actionUrl: '/app/reservations'
  },
  {
    id: 'notif-2',
    title: 'Vehicle Returned',
    message: 'Porsche 911 GT3 RS returned by Marcus Vance. Telemetry logged cleanly.',
    timestamp: '45 min ago',
    type: 'vehicle',
    read: false,
    actionUrl: '/app/fleet'
  },
  {
    id: 'notif-3',
    title: 'Maintenance Completed',
    message: 'Aston Martin DBS Superleggera 5,000 mi service completed by Road Crew.',
    timestamp: '2 hours ago',
    type: 'maintenance',
    read: true,
    actionUrl: '/app/operations'
  },
  {
    id: 'notif-4',
    title: 'New Member Joined',
    message: 'Elena Rostova joined as Black Card tier member. Verification pending.',
    timestamp: '4 hours ago',
    type: 'member',
    read: false,
    actionUrl: '/app/members'
  },
  {
    id: 'notif-5',
    title: 'System Telemetry Sync',
    message: 'All 8 active vehicle GPS and ECU modules synchronized with central server.',
    timestamp: 'Yesterday',
    type: 'system',
    read: true,
    actionUrl: '/app/fleet'
  }
];

class NotificationService {
  private notifications: ADCNotification[] = [...INITIAL_NOTIFICATIONS];

  async getNotifications(): Promise<ADCNotification[]> {
    if (import.meta.env.VITE_ENABLE_MOCK_SERVICES !== 'false') {
      return [...this.notifications];
    }
    return apiClient.get(API_CONFIG.ENDPOINTS.NOTIFICATIONS.LIST);
  }

  async markAsRead(id: string): Promise<ADCNotification[]> {
    if (import.meta.env.VITE_ENABLE_MOCK_SERVICES !== 'false') {
      this.notifications = this.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      );
      return [...this.notifications];
    }
    return apiClient.post(API_CONFIG.ENDPOINTS.NOTIFICATIONS.MARK_READ(id));
  }

  async markAllAsRead(): Promise<ADCNotification[]> {
    if (import.meta.env.VITE_ENABLE_MOCK_SERVICES !== 'false') {
      this.notifications = this.notifications.map((n) => ({ ...n, read: true }));
      return [...this.notifications];
    }
    return apiClient.post('/notifications/read-all');
  }

  async clearAll(): Promise<ADCNotification[]> {
    if (import.meta.env.VITE_ENABLE_MOCK_SERVICES !== 'false') {
      this.notifications = [];
      return [];
    }
    return apiClient.delete(API_CONFIG.ENDPOINTS.NOTIFICATIONS.CLEAR_ALL);
  }

  async addNotification(
    notif: Omit<ADCNotification, 'id' | 'timestamp' | 'read'> & { id?: string; timestamp?: string }
  ): Promise<ADCNotification> {
    const item: ADCNotification = {
      id: notif.id || `notif-${Date.now()}`,
      timestamp: notif.timestamp || 'Just now',
      read: false,
      ...notif
    };
    this.notifications.unshift(item);
    return item;
  }
}

export const notificationService = new NotificationService();
