/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

import axios, { AxiosError, AxiosResponse } from 'axios';

// Create axios instance
const api = axios.create({
  // ✅ Fix: update fallback URL from old dead staging URL to current API
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://api-finadvisor.allcognix.com/api',
  timeout: 60000,
  headers: { 'Content-Type': 'application/json' },
});

// Request interceptor - Add auth token, logging
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Log requests in development
    if (import.meta.env.DEV) {
      console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`, config.data);
    }

    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors, token refresh
// src/api/api.ts - Response interceptor (UPDATED)
api.interceptors.response.use(
  (response: AxiosResponse) => {
    // Log successful responses in development
    if (import.meta.env.DEV) {
      console.log(`✅ API Response: ${response.config.url}`, response.data);
    }
    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as any;
    const requestUrl = originalRequest?.url || '';

    // Handle different error scenarios
    if (error.response) {
      const status = error.response.status;
      const message = (error.response.data as any)?.message || (error.response.data as any)?.detail || 'An error occurred';

      switch (status) {
        case 401:
          // ✅ SKIP token refresh for Zerodha-specific endpoints
          if (requestUrl.includes('/zerodha/')) {
            console.error('❌ Zerodha endpoint 401 - check Zerodha connection:', requestUrl);
            // Let the component handle Zerodha auth errors
            return Promise.reject(error);
          }

          // ✅ Try to refresh token ONLY for main app endpoints
          if (!originalRequest._retry) {
            originalRequest._retry = true;

            try {
              const refreshToken = localStorage.getItem('refreshToken');
              
              if (!refreshToken) {
                throw new Error('No refresh token available');
              }

              // Try to refresh the token
              // const response = await axios.post(
              //   `${import.meta.env.VITE_API_BASE_URL || 'https://finadvisor.allcognix.com/api'}/v1/auth/refresh`,
              const response = await axios.post(
                    `${import.meta.env.VITE_API_BASE_URL}/auth/refresh`,
                { refresh_token: refreshToken },
                { headers: { 'Content-Type': 'application/json' } }
              );

              const { access_token } = response.data;
              
              // Update stored token
              localStorage.setItem('authToken', access_token);

              // Retry original request with new token
              originalRequest.headers.Authorization = `Bearer ${access_token}`;
              return api(originalRequest);
            } catch (refreshError) {
              // Refresh failed - clear everything and redirect
              console.error('❌ Token refresh failed - logging out');
              localStorage.removeItem('authToken');
              localStorage.removeItem('refreshToken');
              localStorage.removeItem('user');
              window.location.href = '/login';
              return Promise.reject(refreshError);
            }
          }

          // If retry failed, logout
          console.error('❌ Unauthorized - redirecting to login');
          localStorage.removeItem('authToken');
          localStorage.removeItem('refreshToken');
          localStorage.removeItem('user');
          window.location.href = '/login';
          break;
        
        case 403:
          console.error('❌ Forbidden:', message);
          break;
        
        case 404:
          console.error('❌ Not Found:', requestUrl);
          break;
        
        case 422:
          console.error('❌ Validation Error:', message);
          break;
        
        case 500:
          console.error('❌ Server Error:', message);
          break;
        
        default:
          console.error(`❌ API Error ${status}:`, message);
      }
    } else if (error.request) {
      console.error('❌ Network error - check connection');
    } else {
      console.error('❌ Request setup error:', error.message);
    }

    return Promise.reject(error);
  }
);


export default api;
