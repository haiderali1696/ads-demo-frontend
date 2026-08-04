// API Architecture & Endpoint Configuration
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || '/api',
  TIMEOUT: 15000,
  HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  ENDPOINTS: {
    AUTH: {
      LOGIN: '/auth/login',
      LOGOUT: '/auth/logout',
      REFRESH: '/auth/refresh',
      ME: '/auth/me',
    },
    FLEET: {
      LIST: '/fleet',
      DETAIL: (id: string) => `/fleet/${id}`,
      UPDATE_STATUS: (id: string) => `/fleet/${id}/status`,
    },
    RESERVATIONS: {
      LIST: '/reservations',
      CREATE: '/reservations',
      UPDATE_STATUS: (id: string) => `/reservations/${id}/status`,
      CANCEL: (id: string) => `/reservations/${id}/cancel`,
    },
    MEMBERS: {
      LIST: '/members',
      DETAIL: (id: string) => `/members/${id}`,
      UPDATE_TIER: (id: string) => `/members/${id}/tier`,
      ADJUST_POINTS: (id: string) => `/members/${id}/points`,
    },
    ANALYTICS: {
      SUMMARY: '/analytics/summary',
      REVENUE: '/analytics/revenue',
      UTILIZATION: '/analytics/utilization',
    },
    NOTIFICATIONS: {
      LIST: '/notifications',
      MARK_READ: (id: string) => `/notifications/${id}/read`,
      CLEAR_ALL: '/notifications/clear',
    },
    SETTINGS: {
      GET: '/settings',
      UPDATE: '/settings',
    },
    AI: {
      EXECUTIVE_SUMMARY: '/ai/executive-summary',
      FLEET_INSIGHTS: '/ai/fleet-insights',
      RESERVATION_SUGGESTIONS: '/ai/reservation-suggestions',
      SUMMARIZE_REPORTS: '/ai/summarize-reports',
      CHAT: '/ai/chat',
    },
  },
};
