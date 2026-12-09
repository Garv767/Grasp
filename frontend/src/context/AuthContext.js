import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('grasp_auth_user');
    const token = localStorage.getItem('grasp_auth_token');
    if (stored && token) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem('grasp_auth_user');
        localStorage.removeItem('grasp_auth_token');
      }
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    try {
      const response = await api.post('/api/auth/login', credentials);
      const { token, user: userData } = response;
      
      setUser(userData);
      localStorage.setItem('grasp_auth_user', JSON.stringify(userData));
      localStorage.setItem('grasp_auth_token', token);
      
      return userData;
    } catch (error) {
      throw new Error(error.message || 'Login failed');
    }
  };

  const register = async (userData) => {
    try {
      const response = await api.post('/api/auth/register', userData);
      const { token, user: newUser } = response;
      
      setUser(newUser);
      localStorage.setItem('grasp_auth_user', JSON.stringify(newUser));
      localStorage.setItem('grasp_auth_token', token);
      
      return newUser;
    } catch (error) {
      throw new Error(error.message || 'Registration failed');
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('grasp_auth_user');
    localStorage.removeItem('grasp_auth_token');
  };

  const value = useMemo(() => ({ 
    user, 
    loading, 
    login, 
    register, 
    logout 
  }), [user, loading]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}



