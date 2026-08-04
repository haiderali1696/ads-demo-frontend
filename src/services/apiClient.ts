import axios from 'axios';

// Enterprise Axios API Client configuration
// Easily toggle between local mock services and real backend REST endpoints
export const apiClient = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
  timeout: 15000
});

// Interceptor for Auth token injection
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adc_auth_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor for response handling and clean errors
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.message || error.message || 'An unexpected API error occurred.';
    console.error('[API Client Error]:', message);
    return Promise.reject(new Error(message));
  }
);
