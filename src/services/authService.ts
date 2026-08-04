import { User, UserRole } from '../types';
import { MOCK_CURRENT_USER, DEMO_ACCOUNTS } from '../constants/mockData';

export class AuthService {
  private static STORAGE_KEY = 'adc_auth_user';
  private static TOKEN_KEY = 'adc_auth_token';

  static async login(email: string, password?: string): Promise<{ user: User; token: string }> {
    // Simulate API delay
    await new Promise((res) => setTimeout(res, 400));

    // Match demo account or default user
    const demo = DEMO_ACCOUNTS.find((a) => a.email.toLowerCase() === email.toLowerCase());
    
    const user: User = demo ? {
      id: `usr_${demo.role.toLowerCase().replace(/\s+/g, '_')}`,
      name: demo.name,
      email: demo.email,
      role: demo.role,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
      location: 'Miami HQ',
      membershipTier: demo.role === 'Executive' ? 'Executive' : undefined,
      memberSince: '2020'
    } : {
      ...MOCK_CURRENT_USER,
      email
    };

    const token = `adc_jwt_${Date.now()}_${user.id}`;
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
    localStorage.setItem(this.TOKEN_KEY, token);

    return { user, token };
  }

  static async loginAsRole(role: UserRole): Promise<{ user: User; token: string }> {
    const demo = DEMO_ACCOUNTS.find((a) => a.role === role);
    return this.login(demo ? demo.email : 'executive@andersondriveclub.com');
  }

  static getCurrentUser(): User | null {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return MOCK_CURRENT_USER;
      }
    }
    return MOCK_CURRENT_USER;
  }

  static getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY) || 'adc_mock_jwt_token';
  }

  static async logout(): Promise<void> {
    localStorage.removeItem(this.STORAGE_KEY);
    localStorage.removeItem(this.TOKEN_KEY);
  }
}
