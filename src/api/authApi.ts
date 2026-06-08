/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/api/authApi.ts
import api from './api';
import { 
  UserCreate, 
  UserLogin, 
  UserUpdate, 
  UserPasswordUpdate,
  UserResponse,
  LoginResponse,
  UserProfile,
  OAuthUrlResponse,
  OAuthCallbackRequest
} from '../types/auth.types';

// Helper for building full URLs when backend returns relative paths
const buildUrl = (u?: string) => {
  if (!u) return u;
  if (u.startsWith('http')) return u;
  return `${api.defaults.baseURL?.replace(/\/$/, '')}${u.startsWith('/') ? '' : '/'}${u}`;
};

export const authApi = {
  // ==========================================
  // Traditional Auth
  // ==========================================
  
  // Register new user
  register: async (userData: UserCreate): Promise<{ message: string; user_id: string }> => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  // Login user
  login: async (credentials: UserLogin): Promise<LoginResponse> => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  // Get current user profile
  getProfile: async (): Promise<UserProfile> => {
    const response = await api.get('/auth/me');
    return response.data;
  },

  // Update user profile
  updateProfile: async (profileData: UserUpdate): Promise<UserResponse> => {
    const response = await api.put('/auth/profile', profileData);
    return response.data;
  },

  // Change password
  changePassword: async (passwordData: UserPasswordUpdate): Promise<{ message: string }> => {
    const response = await api.put('/auth/password', passwordData);
    return response.data;
  },

  // Logout
  logout: async (): Promise<{ message: string }> => {
    const response = await api.post('/auth/logout');
    return response.data;
  },

  // Refresh token
  refreshToken: async (): Promise<LoginResponse> => {
    const response = await api.post('/auth/refresh');
    return response.data;
  },

  // ==========================================
  // OAuth / Google Login
  // ==========================================
  
  // Get Google OAuth login URL
  getGoogleLoginUrl: async (redirectUri: string): Promise<OAuthUrlResponse> => {
    const response = await api.get('/auth/google/login', {
      params: { redirect_uri: redirectUri }
    });
    return response.data;
  },

  // Handle OAuth callback (exchange code for token)
  handleOAuthCallback: async (code: string, state?: string): Promise<LoginResponse> => {
    const response = await api.get('/auth/google/callback', {
      params: { code, state }
    });
    return response.data;
  },

  // Alternative: POST method for OAuth callback
  exchangeOAuthCode: async (callbackData: OAuthCallbackRequest): Promise<LoginResponse> => {
    const response = await api.post('/auth/google/token', callbackData);
    return response.data;
  },

  // Health check
  healthCheck: async (): Promise<{ status: string; service: string }> => {
    const response = await api.get('/auth/health');
    return response.data;
  },
};

export default authApi;
