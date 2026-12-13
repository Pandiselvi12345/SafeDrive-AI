import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('safedrive_user');
      const token = localStorage.getItem('safedrive_token');
      // Clear demo tokens on fresh load so login is always required
      if (token === 'demo_token_safedrive') {
        localStorage.removeItem('safedrive_user');
        localStorage.removeItem('safedrive_token');
        setLoading(false);
        return;
      }
      if (stored && token) {
        setUser(JSON.parse(stored));
      }
    } catch (e) {
      localStorage.clear();
    }
    setLoading(false);
  }, []);

  const DEMO_USER = { _id: '1', name: 'Admin User', email: 'admin@safedrive.ai', role: 'admin', phone: '+91 9876543210' };
  const DEMO_TOKEN = 'demo_token_safedrive';

  const login = async (credentials) => {
    try {
      const data = await authService.login(credentials);
      setUser(data.user);
      localStorage.setItem('safedrive_user', JSON.stringify(data.user));
      localStorage.setItem('safedrive_token', data.token);
      return data;
    } catch (err) {
      // Demo mode fallback when backend is offline
      if (credentials.email === 'admin@safedrive.ai' && credentials.password === 'Admin@123') {
        setUser(DEMO_USER);
        localStorage.setItem('safedrive_user', JSON.stringify(DEMO_USER));
        localStorage.setItem('safedrive_token', DEMO_TOKEN);
        return { user: DEMO_USER, token: DEMO_TOKEN };
      }
      throw err;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('safedrive_user');
    localStorage.removeItem('safedrive_token');
  };

  const register = async (userData) => {
    const data = await authService.register(userData);
    setUser(data.user);
    localStorage.setItem('safedrive_user', JSON.stringify(data.user));
    localStorage.setItem('safedrive_token', data.token);
    return data;
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, register, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
