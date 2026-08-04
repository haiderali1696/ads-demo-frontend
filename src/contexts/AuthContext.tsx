import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRole, AuthState } from '../types';
import { AuthService } from '../services/authService';

interface AuthContextType extends AuthState {
  login: (email: string) => Promise<void>;
  loginAsRole: (role: UserRole) => Promise<void>;
  logout: () => Promise<void>;
  switchRole: (role: UserRole) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    token: null,
    isLoading: true
  });

  useEffect(() => {
    const initAuth = () => {
      const user = AuthService.getCurrentUser();
      const token = AuthService.getToken();
      if (user && token) {
        setState({
          user,
          isAuthenticated: true,
          token,
          isLoading: false
        });
      } else {
        setState({
          user: null,
          isAuthenticated: false,
          token: null,
          isLoading: false
        });
      }
    };
    initAuth();
  }, []);

  const login = async (email: string) => {
    setState((prev) => ({ ...prev, isLoading: true }));
    const { user, token } = await AuthService.login(email);
    setState({
      user,
      isAuthenticated: true,
      token,
      isLoading: false
    });
  };

  const loginAsRole = async (role: UserRole) => {
    setState((prev) => ({ ...prev, isLoading: true }));
    const { user, token } = await AuthService.loginAsRole(role);
    setState({
      user,
      isAuthenticated: true,
      token,
      isLoading: false
    });
  };

  const switchRole = async (role: UserRole) => {
    await loginAsRole(role);
  };

  const logout = async () => {
    await AuthService.logout();
    setState({
      user: null,
      isAuthenticated: false,
      token: null,
      isLoading: false
    });
  };

  return (
    <AuthContext.Provider value={{ ...state, login, loginAsRole, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
