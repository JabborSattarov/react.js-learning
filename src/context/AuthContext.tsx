import React, { createContext, useContext, useState, useEffect } from 'react';
import { storage } from '../utils/storage';
import type { TokensInterface } from '../types/auth';

interface AuthContextType {
  isAuthenticated: boolean;
  login: (tokens: TokensInterface, id:string) => void;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const access_token = storage.getAccessToken();
    if (access_token) {
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const login = (tokens: TokensInterface, id:string) => {
    storage.setAccessToken(tokens.access_token);
    storage.setRefreshToken(tokens.refresh_token);
    storage.setHash(tokens.hash);
    storage.setId(id);
    setIsAuthenticated(true);
  };

  const logout = () => {
    storage.removeAccessToken();
    storage.removeRefreshToken();
    storage.removeHash();
    storage.removeId();
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
