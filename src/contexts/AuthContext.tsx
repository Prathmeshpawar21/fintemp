/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/contexts/AuthContext.tsx
import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { UserResponse, AuthState } from '../types/auth.types';
import authApi from '../api/authApi';
import { subscriptionApi } from '../api/subscriptionApi';
import { UserFeaturesResponse } from '../types/subscription.types';

// Extended user profile type
interface UserProfile {
  user: {
    id: string;
    email: string;
    first_name: string;
    last_name?: string;
    full_name?: string;
    profile_picture?: string;
    role: string;
    subscription_tier: string;
    created_at: string;
    keycloak_id: string | null;
    oauth_provider?: string;
  };
  financial_profile: {
    monthly_income: number;
    annual_income: number;
    net_worth: number;
    profile_completion: number;
  } | null;
}

// Extended AuthState
interface ExtendedAuthState extends AuthState {
  userProfile: UserProfile | null;
  plan: string;
  unlockedFeatures: string[];
}

// Auth actions
type AuthAction =
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS'; payload: { user: UserResponse; token: string; features: UserFeaturesResponse } }
  | { type: 'LOGIN_FAILURE'; payload: string }
  | { type: 'LOGOUT' }
  | { type: 'UPDATE_USER'; payload: UserResponse }
  | { type: 'UPDATE_PROFILE'; payload: UserProfile }
  | { type: 'UPDATE_FEATURES'; payload: UserFeaturesResponse }
  | { type: 'CLEAR_ERROR' };

// Initial state
const initialState: ExtendedAuthState = {
  user: null,
  token: localStorage.getItem('authToken'),
  isAuthenticated: !!localStorage.getItem('authToken'),
  isLoading: true,
  error: null,
  userProfile: null,
  plan: 'free',
  unlockedFeatures: ['dashboard'],
};

// Auth reducer
const authReducer = (state: ExtendedAuthState, action: AuthAction): ExtendedAuthState => {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, isLoading: true, error: null };

    case 'LOGIN_SUCCESS':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        isLoading: false,
        error: null,
        plan: action.payload.features.plan,
        unlockedFeatures: action.payload.features.unlocked_features,
      };

    case 'LOGIN_FAILURE':
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
        error: action.payload,
        userProfile: null,
        plan: 'free',
        unlockedFeatures: ['dashboard'],
      };

    case 'LOGOUT':
      return {
        ...initialState,
        isLoading: false,
      };

    case 'UPDATE_USER':
      return { ...state, user: action.payload };

    case 'UPDATE_PROFILE':
      return { ...state, userProfile: action.payload };

    case 'UPDATE_FEATURES':
      return {
        ...state,
        plan: action.payload.plan,
        unlockedFeatures: action.payload.unlocked_features,
      };

    case 'CLEAR_ERROR':
      return { ...state, error: null };

    default:
      return state;
  }
};

// Reusable error extraction helper
const extractErrorMessage = (error: any, defaultMessage: string = 'An error occurred'): string => {
  if (error?.response?.data?.message) return error.response.data.message;
  if (error?.response?.data?.detail) {
    if (typeof error.response.data.detail === 'string') return error.response.data.detail;
    if (Array.isArray(error.response.data.detail))
      return error.response.data.detail.map((err: any) => err.msg || err).join(', ');
  }
  if (error?.message) return error.message;
  return defaultMessage;
};

// Context
export const AuthContext = createContext<{
  state: ExtendedAuthState;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: any) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  loginWithToken: (token: string) => Promise<void>;
  handleOAuthCallback: (code: string, state?: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (user: UserResponse) => void;
  fetchUserProfile: () => Promise<void>;
  clearError: () => void;
  refreshFeatures: () => Promise<void>;
} | null>(null);

// Provider props
interface AuthProviderProps {
  children: ReactNode;
}

// Auth Provider
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Load user features from backend
  const loadUserFeatures = async () => {
    try {
      const features = await subscriptionApi.getUserFeatures();
      dispatch({ type: 'UPDATE_FEATURES', payload: features });
    } catch (error) {
      console.error('Failed to load user features:', error);
      dispatch({
        type: 'UPDATE_FEATURES',
        payload: { plan: 'free', unlocked_features: ['dashboard'] } as UserFeaturesResponse,
      });
    }
  };

  const refreshFeatures = async () => {
    await loadUserFeatures();
  };

  // Fetch complete user profile
  const fetchUserProfile = async () => {
    const token = state.token || localStorage.getItem('authToken');
    if (!token) return;

    try {
      const profileData = await authApi.getProfile();
      dispatch({ type: 'UPDATE_PROFILE', payload: profileData as UserProfile });
    } catch (error) {
      console.error('Failed to fetch user profile:', error);
    }
  };

  // Restore session on mount
  useEffect(() => {
    const restoreSession = async () => {
      const token = localStorage.getItem('authToken');
      const storedUser = localStorage.getItem('user');

      console.log('🔄 Restoring session...');
      console.log('Has token:', !!token);
      console.log('Has user:', !!storedUser);

      if (token && storedUser) {
        try {
          const user = JSON.parse(storedUser);
          const profileData = await authApi.getProfile();
          const features = await subscriptionApi.getUserFeatures();

          dispatch({
            type: 'LOGIN_SUCCESS',
            payload: {
              user: profileData.user || user,
              token,
              features,
            },
          });
          dispatch({ type: 'UPDATE_PROFILE', payload: profileData as UserProfile });

          console.log('✅ Session restored:', profileData.user?.email || user.email);
        } catch (error) {
          console.error('❌ Session restore failed:', error);
          localStorage.removeItem('authToken');
          localStorage.removeItem('user');
          dispatch({ type: 'LOGOUT' });
        }
      } else {
        console.log('ℹ️ No session to restore');
        dispatch({ type: 'LOGIN_START' });
        dispatch({ type: 'LOGOUT' });
      }
    };

    restoreSession();
  }, []);

  // Login function
  const login = async (email: string, password: string) => {
    dispatch({ type: 'LOGIN_START' });
    try {
      const response = await authApi.login({ email, password });
      localStorage.setItem('authToken', response.access_token);
      localStorage.setItem('user', JSON.stringify(response.user));
      const features = await subscriptionApi.getUserFeatures();
      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: { user: response.user, token: response.access_token, features },
      });
      await fetchUserProfile();
    } catch (error: any) {
      const errorMessage = extractErrorMessage(error, 'Login failed');
      dispatch({ type: 'LOGIN_FAILURE', payload: errorMessage });
      throw error;
    }
  };

  // Register function
  const register = async (userData: any) => {
    dispatch({ type: 'LOGIN_START' });
    try {
      await authApi.register(userData);
      await login(userData.email, userData.password);
    } catch (error: any) {
      const errorMessage = extractErrorMessage(error, 'Registration failed');
      dispatch({ type: 'LOGIN_FAILURE', payload: errorMessage });
      throw error;
    }
  };

  // Google OAuth Login
  const loginWithGoogle = async () => {
    try {
      dispatch({ type: 'LOGIN_START' });
      const redirectUri = `${window.location.origin}/auth/callback`;
      const { auth_url, state: oauthState } = await authApi.getGoogleLoginUrl(redirectUri);
      sessionStorage.setItem('oauth_state', oauthState);
      window.location.href = auth_url;
    } catch (error: any) {
      console.error('Google login initiation failed:', error);
      const errorMessage = extractErrorMessage(error, 'Failed to initiate Google login');
      dispatch({ type: 'LOGIN_FAILURE', payload: errorMessage });
      throw error;
    }
  };

  // Login with token (used after OAuth callback)
  const loginWithToken = async (token: string) => {
    try {
      dispatch({ type: 'LOGIN_START' });
      localStorage.setItem('authToken', token);
      const profileData = await authApi.getProfile();
      localStorage.setItem('user', JSON.stringify(profileData.user));
      const features = await subscriptionApi.getUserFeatures();

      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: { user: profileData.user, token, features },
      });
      dispatch({ type: 'UPDATE_PROFILE', payload: profileData as UserProfile });
      sessionStorage.removeItem('oauth_state');
      console.log('✅ loginWithToken success:', profileData.user?.email);
    } catch (error: any) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      const errorMessage = extractErrorMessage(error, 'Authentication failed');
      dispatch({ type: 'LOGIN_FAILURE', payload: errorMessage });
      throw error;
    }
  };

  // Handle OAuth Callback
  const handleOAuthCallback = async (code: string, state?: string) => {
    try {
      dispatch({ type: 'LOGIN_START' });
      const storedState = sessionStorage.getItem('oauth_state');
      if (state && storedState && state !== storedState) {
        throw new Error('Invalid OAuth state');
      }
      const response = await authApi.handleOAuthCallback(code, state);
      localStorage.setItem('authToken', response.access_token);
      localStorage.setItem('user', JSON.stringify(response.user));
      const features = await subscriptionApi.getUserFeatures();

      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: {
          user: response.user,
          token: response.access_token,
          features,
        },
      });
      sessionStorage.removeItem('oauth_state');
      await fetchUserProfile();
    } catch (error: any) {
      console.error('OAuth callback failed:', error);
      const errorMessage = extractErrorMessage(error, 'OAuth authentication failed');
      dispatch({ type: 'LOGIN_FAILURE', payload: errorMessage });
      throw error;
    }
  };

  // Logout function
  const logout = async () => {
    try {
      if (state.token) await authApi.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      sessionStorage.removeItem('oauth_state');
      console.log('✅ Logout complete');
      dispatch({ type: 'LOGOUT' });
    }
  };

  // Update user
  const updateUser = (user: UserResponse) => {
    dispatch({ type: 'UPDATE_USER', payload: user });
  };

  // Clear error
  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  return (
    <AuthContext.Provider
      value={{
        state,
        login,
        register,
        loginWithGoogle,
        loginWithToken,
        handleOAuthCallback,
        logout,
        updateUser,
        fetchUserProfile,
        clearError,
        refreshFeatures,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook
export const useAuth = () => {
  const context = useContext(AuthContext);
  
  // ✅ If context not ready, return safe default (no throw)
  if (!context) {
    return {
      state: {
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: true,
        error: null,
        userProfile: null,
        plan: 'free',
        unlockedFeatures: ['dashboard'],
      },
      login: async () => {},
      register: async () => {},
      loginWithGoogle: async () => {},
      loginWithToken: async () => {},
      handleOAuthCallback: async () => {},
      logout: async () => {},
      updateUser: () => {},
      fetchUserProfile: async () => {},
      clearError: () => {},
      refreshFeatures: async () => {},
    };
  }
  
  return context;
};