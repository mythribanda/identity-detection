import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Role, Permission } from '../types';
import { DEMO_USERS } from '../data/demoUsers';

interface AuthContextType {
  user: User | null;
  role: Role | null;
  permissions: Permission[];
  isAuthenticated: boolean;
  login: (email: string, password?: string) => boolean;
  logout: () => void;
  switchDemoRole: (email: string) => void;
  hasPermission: (permission: Permission) => boolean;
  hasAnyRole: (roles: Role[]) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_STORAGE_KEY = 'nexa_auth_user_email';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Default to Verification Officer for primary SIH demo, or load from storage
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem(AUTH_STORAGE_KEY);
    if (saved && DEMO_USERS[saved]) {
      return DEMO_USERS[saved];
    }
    // Default logged in as Verification Officer (or null if on login page)
    return DEMO_USERS['officer@nexa.gov'];
  });

  const login = (email: string, _password?: string): boolean => {
    const foundUser = DEMO_USERS[email.toLowerCase().trim()];
    if (foundUser) {
      setCurrentUser(foundUser);
      localStorage.setItem(AUTH_STORAGE_KEY, foundUser.email);
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  };

  const switchDemoRole = (email: string) => {
    if (DEMO_USERS[email]) {
      setCurrentUser(DEMO_USERS[email]);
      localStorage.setItem(AUTH_STORAGE_KEY, email);
    }
  };

  const hasPermission = (permission: Permission): boolean => {
    if (!currentUser) return false;
    return currentUser.permissions.includes(permission);
  };

  const hasAnyRole = (roles: Role[]): boolean => {
    if (!currentUser) return false;
    return roles.includes(currentUser.role);
  };

  return (
    <AuthContext.Provider
      value={{
        user: currentUser,
        role: currentUser?.role || null,
        permissions: currentUser?.permissions || [],
        isAuthenticated: !!currentUser,
        login,
        logout,
        switchDemoRole,
        hasPermission,
        hasAnyRole,
      }}
    >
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
