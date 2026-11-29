import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('marketgrid_token') || '');
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('marketgrid_user') || 'null');
    } catch {
      return null;
    }
  });

  const parseJwt = (jwtToken) => {
    try {
      const base64Url = jwtToken.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      return JSON.parse(decodeURIComponent(atob(base64).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join('')));
    } catch {
      return null;
    }
  };

  const login = async (email, password) => {
    const res = await authApi.login({ email, password });
    const receivedToken = res.data.token;
    const claims = parseJwt(receivedToken);
    const role = claims?.role || 'USER';
    const emailSubject = claims?.sub || email;

    const userData = { email: emailSubject, role };
    setToken(receivedToken);
    setUser(userData);

    localStorage.setItem('marketgrid_token', receivedToken);
    localStorage.setItem('marketgrid_user', JSON.stringify(userData));
    return userData;
  };

  const logout = () => {
    setToken('');
    setUser(null);
    localStorage.removeItem('marketgrid_token');
    localStorage.removeItem('marketgrid_user');
  };

  return (
    <AuthContext.Provider value={{ token, user, role: user?.role || 'GUEST', login, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
