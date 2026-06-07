import React, { createContext, useContext, useState, useEffect } from 'react';

/**
 * Role enumeration for the application.
 */
export enum UserRole {
  DONOR = 'donor',
  HOSPITAL = 'hospital',
  ADMIN = 'admin',
  LABORATORY = 'laboratory'
}

/**
 * User type matching server.
 */
interface User {
  id: string | number;
  name: string;
  email: string;
  role: UserRole;
  status: 'Approved' | 'Pending' | 'Ignored';
  bloodGroup?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password?: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedUserStr = localStorage.getItem('lifelink_user');
    if (savedUserStr) {
      const savedUser = JSON.parse(savedUserStr);
      setUser(savedUser);
      fetch(`/api/users/${savedUser.id}`)
        .then(res => {
          if (res.ok) return res.json();
        })
        .then(freshUser => {
          if (freshUser) {
            setUser(freshUser);
            localStorage.setItem('lifelink_user', JSON.stringify(freshUser));
          }
        })
        .catch(err => console.error("Error refreshing user session", err));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password?: string) => {
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.error || "Login failed");
    }

    const userData = await res.json();
    setUser(userData);
    localStorage.setItem('lifelink_user', JSON.stringify(userData));
  };

  const register = async (data: any) => {
    const res = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.error || "Registration failed");
    }

    const userData = await res.json();
    if (userData.status === 'Approved') {
      setUser(userData);
      localStorage.setItem('lifelink_user', JSON.stringify(userData));
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('lifelink_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
