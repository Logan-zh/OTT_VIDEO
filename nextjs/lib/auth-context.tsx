'use client';
import { createContext, useContext, useEffect, useReducer, ReactNode } from 'react';
import { getMe } from './api';

interface AuthUser {
  id: number;
  email: string;
  username: string;
  avatar_url?: string;
}

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
}

type AuthAction =
  | { type: 'SET'; user: AuthUser; token: string }
  | { type: 'CLEAR' }
  | { type: 'LOADED' };

const initialState: AuthState = { user: null, token: null, loading: true };

function reducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'SET':
      return { user: action.user, token: action.token, loading: false };
    case 'CLEAR':
      return { user: null, token: null, loading: false };
    case 'LOADED':
      return { ...state, loading: false };
    default:
      return state;
  }
}

const AuthContext = createContext<{
  state: AuthState;
  login: (token: string, user: AuthUser) => void;
  logout: () => void;
}>({ state: initialState, login: () => {}, logout: () => {} });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { dispatch({ type: 'LOADED' }); return; }
    getMe(token)
      .then((user) => dispatch({ type: 'SET', user, token }))
      .catch(() => { localStorage.removeItem('token'); dispatch({ type: 'LOADED' }); });
  }, []);

  function login(token: string, user: AuthUser) {
    localStorage.setItem('token', token);
    dispatch({ type: 'SET', user, token });
  }

  function logout() {
    localStorage.removeItem('token');
    dispatch({ type: 'CLEAR' });
  }

  return <AuthContext.Provider value={{ state, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
