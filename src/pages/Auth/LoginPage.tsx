/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/pages/Auth/LoginPage.tsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Eye, 
  EyeOff, 
  ArrowRight, 
  Shield, 
  Zap, 
  Lock, 
  Mail, 
  Smartphone, 
  ChartLine, 
  Coins,
  XCircle,
  AlertCircle 
} from 'lucide-react';
import toast from 'react-hot-toast';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [backendError, setBackendError] = useState<string>(''); // ✅ New: Backend error state
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({}); // ✅ Field-specific errors
  
  const { login, loginWithGoogle, state } = useAuth();
  const navigate = useNavigate();

  // ✅ Clear backend error when user starts typing
  useEffect(() => {
    if (backendError) {
      setBackendError('');
      setFieldErrors({});
    }
  }, [email, password]);

  // ✅ Extract backend error message
  const extractErrorMessage = (error: any): string => {
    // Try error.response.data.message (FastAPI format)
    if (error?.response?.data?.message) {
      return error.response.data.message;
    }
    
    // Try error.response.data.detail (alternative FastAPI format)
    if (error?.response?.data?.detail) {
      if (typeof error.response.data.detail === 'string') {
        return error.response.data.detail;
      }
      // Handle array of validation errors
      if (Array.isArray(error.response.data.detail)) {
        return error.response.data.detail.map((err: any) => err.msg || err).join(', ');
      }
    }

    // Try error.message (JavaScript error)
    if (error?.message) {
      return error.message;
    }

    // Default
    return 'Login failed. Please try again.';
  };

  // ✅ Map backend errors to user-friendly messages (login-specific)
  const getFriendlyErrorMessage = (message: string): string => {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('invalid credentials') || lowerMessage.includes('invalid email or password')) {
      return 'Invalid email or password. Please check your credentials and try again.';
    }
    if (lowerMessage.includes('user not found') || lowerMessage.includes('no account')) {
      return 'No account found with this email. Please sign up first.';
    }
    if (lowerMessage.includes('account is deactivated') || lowerMessage.includes('account is disabled')) {
      return 'Your account has been deactivated. Please contact support.';
    }
    if (lowerMessage.includes('email not verified') || lowerMessage.includes('verify your email')) {
      return 'Please verify your email address before logging in. Check your inbox.';
    }
    if (lowerMessage.includes('too many') || lowerMessage.includes('rate limit')) {
      return 'Too many login attempts. Please wait a few minutes and try again.';
    }
    if (lowerMessage.includes('network') || lowerMessage.includes('timeout') || lowerMessage.includes('econnrefused')) {
      return 'Connection failed. Please check your internet connection and try again.';
    }
    if (lowerMessage.includes('server') || lowerMessage.includes('500') || lowerMessage.includes('503')) {
      return 'Our servers are experiencing issues. Please try again in a few moments.';
    }
    if (lowerMessage.includes('unauthorized') || lowerMessage.includes('401')) {
      return 'Authentication failed. Please check your email and password.';
    }

    // Return original message if no mapping found
    return message;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Clear previous errors
    setBackendError('');
    setFieldErrors({});

    // Basic validation
    if (!email || !password) {
      toast.error('Please fill in all fields');
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setFieldErrors({ email: 'Please enter a valid email address' });
      toast.error('Please enter a valid email address');
      return;
    }

    try {
      await login(email, password);
      
      // Success - navigate to dashboard
      toast.success('🎉 Login successful! Welcome back.');
      navigate('/dashboard');
      
    } catch (error: any) {
      console.error('Login error:', error);
      
      // ✅ Extract and display backend error
      const rawError = extractErrorMessage(error);
      const friendlyError = getFriendlyErrorMessage(rawError);
      
      setBackendError(friendlyError);
      toast.error(friendlyError);
      
      // ✅ Highlight specific fields based on error type
      const lowerError = friendlyError.toLowerCase();
      if (lowerError.includes('email') || lowerError.includes('account')) {
        setFieldErrors({ email: 'Please check your email address' });
      } else if (lowerError.includes('password') || lowerError.includes('credentials')) {
        setFieldErrors({ password: 'Please check your password' });
      }
    }
  };

  // ✅ Handle Google login
  const handleGoogleLogin = async () => {
    try {
      setBackendError('');
      await loginWithGoogle();
      // Redirect will happen automatically after OAuth callback
    } catch (error: any) {
      console.error('Google login error:', error);
      const errorMessage = extractErrorMessage(error);
      const friendlyError = getFriendlyErrorMessage(errorMessage);
      setBackendError(friendlyError);
      toast.error(friendlyError);
    }
  };

  useEffect(() => {
    if (state.isAuthenticated && !state.isLoading) {
      navigate('/dashboard');
    }
  }, [state.isAuthenticated, state.isLoading, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex flex-col lg:flex-row items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-400/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute inset-0 bg-[radial-gradient(transparent_1px,transparent_1px)] [background-size:16px_16px] opacity-30"></div>
      </div>

      {/* Left Side - Branding */}
      <div className="relative z-10 w-full lg:w-1/2 p-8 lg:p-16">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center shadow-2xl">
              <ChartLine className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                 AI Finance
              </h1>
              <p className="text-sm text-slate-600 mt-1">Professional Wealth Management</p>
            </div>
          </div>

          <h2 className="text-5xl font-bold leading-tight mb-6">
            <span className="bg-gradient-to-r from-slate-900 to-blue-600 bg-clip-text text-transparent">
              Take Control of Your
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
              Financial Future
            </span>
          </h2>

          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            Join over 50,000 investors who trust our AI-powered platform to optimize their portfolios, 
            reduce taxes, and build lasting wealth with institutional-grade insights.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <div className="bg-white/70 backdrop-blur-sm rounded-xl p-4 border border-slate-200 shadow-sm">
              <div className="flex items-center space-x-3 mb-2">
                <Shield className="h-5 w-5 text-green-500" />
                <span className="font-semibold text-slate-800">Bank-Level Security</span>
              </div>
              <p className="text-sm text-slate-600">256-bit encryption</p>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl p-4 border border-slate-200 shadow-sm">
              <div className="flex items-center space-x-3 mb-2">
                <Coins className="h-5 w-5 text-yellow-500" />
                <span className="font-semibold text-slate-800">Smart Portfolio AI</span>
              </div>
              <p className="text-sm text-slate-600">Predictive analytics</p>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl p-4 border border-slate-200 shadow-sm">
              <div className="flex items-center space-x-3 mb-2">
                <Zap className="h-5 w-5 text-blue-500" />
                <span className="font-semibold text-slate-800">Real-Time Insights</span>
              </div>
              <p className="text-sm text-slate-600">Live market data </p>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl p-4 border border-slate-200 shadow-sm">
              <div className="flex items-center space-x-3 mb-2">
                <Smartphone className="h-5 w-5 text-cyan-500" />
                <span className="font-semibold text-slate-800">Mobile Optimized</span>
              </div>
              <p className="text-sm text-slate-600">Access anywhere, anytime</p>
            </div>

          </div>

          {/* <div className="flex items-center space-x-4 text-sm text-slate-600">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>10,000+ Active Users</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>ISO 27001 Certified</span>
            </div>
          </div> */}

        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="relative z-10 w-full lg:w-1/2 p-8 lg:p-16 flex items-center justify-center">
        <div className="w-full max-w-md">
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-8 lg:p-10">
            <div className="mb-8">
              <h2 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-2">Welcome Back</h2>
              <p className="text-slate-600">Sign in to your professional dashboard</p>
            </div>

            {/* ✅ Enhanced error display */}
            {(backendError || state.error) && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                <div className="flex items-start space-x-3">
                  <XCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-red-800 mb-1">Login Failed</p>
                    <p className="text-sm text-red-600">
                      {backendError || state.error}
                    </p>
                  </div>
                  <button
                    onClick={() => setBackendError('')}
                    className="text-red-400 hover:text-red-600 transition-colors"
                  >
                    <XCircle className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">Professional Email</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                    <Mail className={`h-5 w-5 transition-colors ${
                      fieldErrors.email ? 'text-red-400' : 'text-slate-400 group-focus-within:text-blue-500'
                    }`} />
                  </div>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={state.isLoading}
                    className={`w-full pl-12 pr-4 py-4 bg-white border rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all duration-200 ${
                      fieldErrors.email
                        ? 'border-red-300 focus:ring-red-500/50 focus:border-red-500'
                        : 'border-slate-200 focus:ring-blue-500/50 focus:border-blue-500'
                    }`}
                    placeholder="john.doe@company.com"
                    required
                  />
                </div>
                {fieldErrors.email && (
                  <div className="mt-2 flex items-center space-x-1">
                    <AlertCircle className="h-3 w-3 text-red-500" />
                    <p className="text-xs text-red-600">{fieldErrors.email}</p>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">Secure Password</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                    <Lock className={`h-5 w-5 transition-colors ${
                      fieldErrors.password ? 'text-red-400' : 'text-slate-400 group-focus-within:text-blue-500'
                    }`} />
                  </div>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={state.isLoading}
                    className={`w-full pl-12 pr-12 py-4 bg-white border rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all duration-200 ${
                      fieldErrors.password
                        ? 'border-red-300 focus:ring-red-500/50 focus:border-red-500'
                        : 'border-slate-200 focus:ring-blue-500/50 focus:border-blue-500'
                    }`}
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                {fieldErrors.password && (
                  <div className="mt-2 flex items-center space-x-1">
                    <AlertCircle className="h-3 w-3 text-red-500" />
                    <p className="text-xs text-red-600">{fieldErrors.password}</p>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                  <span className="text-sm text-slate-600">Remember this device</span>
                </label>
                <button 
                  type="button" 
                  onClick={() => toast.info('Password reset feature coming soon!')} 
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                disabled={state.isLoading}
                className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:shadow-2xl hover:scale-[1.02] active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 group"
              >
                {state.isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Authenticating...</span>
                  </>
                ) : (
                  <>
                    <span>Access Dashboard</span>
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-8">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-slate-500">Or continue with</span>
                </div>
              </div>

              <button 
                type="button"
                onClick={handleGoogleLogin}
                disabled={state.isLoading}
                className="mt-6 w-full py-3 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:shadow-md transition-all duration-200 flex items-center justify-center space-x-3 group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span className="text-sm text-slate-700 group-hover:text-slate-900 transition-colors">
                  Continue with Google
                </span>
              </button>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-slate-600">
              New to our platform?{' '}
              <Link to="/register" className="text-blue-600 hover:text-blue-700 font-semibold transition-colors underline">
                Create Professional Account
              </Link>
            </p>
          </div>

          {/* <div className="mt-8 flex items-center justify-center space-x-6 text-xs text-slate-500">
            <a href="#" className="hover:text-slate-700 transition-colors">Privacy Policy</a>
            <div className="w-1 h-1 bg-slate-400 rounded-full"></div>
            <a href="#" className="hover:text-slate-700 transition-colors">Terms of Service</a>
            <div className="w-1 h-1 bg-slate-400 rounded-full"></div>
            <a href="#" className="hover:text-slate-700 transition-colors">Support</a>
          </div> */}
        </div>
      </div>

      {/* Mobile Footer - Hidden on desktop */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-slate-200 p-4">
        <div className="flex items-center justify-center space-x-4 text-xs text-slate-500">
          <span>© 2025 Allcognix AI Finance</span>
          <div className="w-1 h-1 bg-slate-400 rounded-full"></div>
          <span>Professional Edition</span>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
