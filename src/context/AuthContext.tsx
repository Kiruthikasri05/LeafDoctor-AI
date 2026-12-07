import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthState } from '../types';

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo User
const DEMO_USER = {
  id: 'demo-1',
  name: 'Demo User',
  email: 'demo@leafdoctor.ai',
  password: 'demo123'
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('leafdoctor_user');
    if (savedUser) {
      setState({
        user: JSON.parse(savedUser),
        isAuthenticated: true,
        isLoading: false,
      });
    } else {
      setState(prev => ({ ...prev, isLoading: false }));
    }
  }, []);

  const login = async (email: string, password: string) => {
    setError(null);
    setState(prev => ({ ...prev, isLoading: true }));

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Check demo credentials
    if (email === DEMO_USER.email && password === DEMO_USER.password) {
      const user = { id: DEMO_USER.id, name: DEMO_USER.name, email: DEMO_USER.email };
      localStorage.setItem('leafdoctor_user', JSON.stringify(user));
      setState({ user, isAuthenticated: true, isLoading: false });
      return;
    }

    // Check local storage for registered users
    const users = JSON.parse(localStorage.getItem('leafdoctor_registered_users') || '[]');
    const user = users.find((u: any) => u.email === email && u.password === password);

    if (user) {
      const { password, ...userSansPassword } = user;
      localStorage.setItem('leafdoctor_user', JSON.stringify(userSansPassword));
      setState({ user: userSansPassword, isAuthenticated: true, isLoading: false });
    } else {
      setState(prev => ({ ...prev, isLoading: false }));
      throw new Error('Invalid email or password');
    }
  };

  const signup = async (name: string, email: string, password: string) => {
    setError(null);
    setState(prev => ({ ...prev, isLoading: true }));

    await new Promise(resolve => setTimeout(resolve, 800));

    const users = JSON.parse(localStorage.getItem('leafdoctor_registered_users') || '[]');
    
    if (users.some((u: any) => u.email === email) || email === DEMO_USER.email) {
      setState(prev => ({ ...prev, isLoading: false }));
      throw new Error('Email already registered');
    }

    const newUser = { id: crypto.randomUUID(), name, email, password };
    users.push(newUser);
    localStorage.setItem('leafdoctor_registered_users', JSON.stringify(users));

    const { password: _, ...userSansPassword } = newUser;
    localStorage.setItem('leafdoctor_user', JSON.stringify(userSansPassword));
    setState({ user: userSansPassword, isAuthenticated: true, isLoading: false });
  };

  const logout = () => {
    localStorage.removeItem('leafdoctor_user');
    setState({ user: null, isAuthenticated: false, isLoading: false });
  };

  return (
    <AuthContext.Provider value={{ ...state, login, signup, logout, error }}>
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
