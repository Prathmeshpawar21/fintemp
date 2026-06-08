/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/pages/Auth/RegisterPage.tsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  Eye,
  EyeOff,
  ArrowRight,
  Shield,
  Zap,
  UserPlus,
  Mail,
  Lock,
  User,
  Building,
  CheckCircle,
  ChartLine,
  AlertCircle,
  XCircle,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { UserCreate } from '../../types/auth.types';

const RegisterPage: React.FC = () => {
  const [formData, setFormData] = useState<UserCreate>({
    email: '',
    password: '',
    first_name: '',
    last_name: '',
  });
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [isEmailValid, setIsEmailValid] = useState(false);
  
  // Validation states
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [backendError, setBackendError] = useState<string>(''); // ✅ New: Backend error state

  const { register, loginWithGoogle, state } = useAuth();
  const navigate = useNavigate();

  // ✅ Clear backend error when user starts typing
  useEffect(() => {
    if (backendError) {
      setBackendError('');
    }
  }, [formData.email, formData.password, formData.first_name, formData.last_name]);

  // Validation functions
  const validateEmail = (email: string): string => {
    if (!email) return 'Email is required';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return 'Please enter a valid email';
    return '';
  };

  const validateFirstName = (name: string): string => {
    if (!name.trim()) return 'First name is required';
    if (name.trim().length < 1) return 'First name must be at least 1 character';
    if (name.trim().length > 100) return 'First name is too long';
    return '';
  };

  const validateLastName = (name: string): string => {
    if (name && name.trim().length > 100) return 'Last name is too long';
    return '';
  };

  const validatePassword = (password: string): string => {
    if (!password) return 'Password is required';
    if (password.length < 6) return 'Password must be at least 6 characters';
    if (password.length > 128) return 'Password is too long';
    if (!/[A-Z]/.test(password)) return 'Password must contain an uppercase letter';
    if (!/[a-z]/.test(password)) return 'Password must contain a lowercase letter';
    if (!/[0-9]/.test(password)) return 'Password must contain a number';
    return '';
  };

  const validateConfirmPassword = (confirm: string): string => {
    if (!confirm) return 'Please confirm your password';
    if (confirm !== formData.password) return 'Passwords do not match';
    return '';
  };

  // Handle input changes with real-time validation
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));

    // Real-time validation
    let error = '';
    switch (name) {
      case 'email':
        error = validateEmail(value);
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        setIsEmailValid(emailRegex.test(value));
        break;
      case 'first_name':
        error = validateFirstName(value);
        break;
      case 'last_name':
        error = validateLastName(value);
        break;
      case 'password':
        error = validatePassword(value);
        if (confirmPassword) {
          setErrors(prev => ({
            ...prev,
            confirmPassword: validateConfirmPassword(confirmPassword)
          }));
        }
        break;
    }

    setErrors(prev => ({ ...prev, [name]: error }));
  };

  // Handle confirm password change
  const handleConfirmPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setConfirmPassword(value);
    const error = validateConfirmPassword(value);
    setErrors(prev => ({ ...prev, confirmPassword: error }));
  };

  // Handle field blur
  const handleBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  };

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
    return 'Registration failed. Please try again.';
  };

  // ✅ Map backend errors to user-friendly messages
  const getFriendlyErrorMessage = (message: string): string => {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('email already exists') || lowerMessage.includes('user with this email')) {
      return 'This email is already registered. Please use a different email or try logging in.';
    }
    if (lowerMessage.includes('invalid email')) {
      return 'Please enter a valid email address.';
    }
    if (lowerMessage.includes('password') && lowerMessage.includes('weak')) {
      return 'Password is too weak. Please use a stronger password with uppercase, lowercase, and numbers.';
    }
    if (lowerMessage.includes('password') && lowerMessage.includes('short')) {
      return 'Password must be at least 6 characters long.';
    }
    if (lowerMessage.includes('first name')) {
      return 'Please provide a valid first name.';
    }
    if (lowerMessage.includes('network') || lowerMessage.includes('timeout')) {
      return 'Network error. Please check your connection and try again.';
    }
    if (lowerMessage.includes('server') || lowerMessage.includes('500')) {
      return 'Server error. Our team has been notified. Please try again later.';
    }

    // Return original message if no mapping found
    return message;
  };

  // Submit handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isSubmitting) {
      toast.error('Please wait, registration in progress...');
      return;
    }

    // Clear previous backend error
    setBackendError('');

    // Mark all fields as touched
    setTouched({
      first_name: true,
      last_name: true,
      email: true,
      password: true,
      confirmPassword: true,
    });

    // Validate all fields
    const newErrors: Record<string, string> = {
      first_name: validateFirstName(formData.first_name),
      last_name: validateLastName(formData.last_name || ''),
      email: validateEmail(formData.email),
      password: validatePassword(formData.password),
      confirmPassword: validateConfirmPassword(confirmPassword),
    };

    setErrors(newErrors);

    // Check for errors
    const hasErrors = Object.values(newErrors).some(error => error !== '');
    
    if (hasErrors) {
      toast.error('Please fix all errors before submitting');
      return;
    }

    if (!acceptedTerms) {
      toast.error('Please accept the Terms of Service and Privacy Policy');
      return;
    }

    setIsSubmitting(true);

    try {
      await register(formData);

      // Success case
      toast.success('🎉 Registration successful! Welcome to AI Finance Advisor.');
      navigate('/dashboard');
      
    } catch (error: any) {
      console.error('Registration error:', error);
      
      // ✅ Extract and display backend error
      const rawError = extractErrorMessage(error);
      const friendlyError = getFriendlyErrorMessage(rawError);
      
      setBackendError(friendlyError);
      toast.error(friendlyError);
      
      // ✅ Highlight email field if it's an "email exists" error
      if (friendlyError.toLowerCase().includes('email')) {
        setErrors(prev => ({ ...prev, email: 'This email is already registered' }));
        setTouched(prev => ({ ...prev, email: true }));
      }
      
    } finally {
      setIsSubmitting(false);
    }
  };

  // ✅ Handle Google Sign-up
  const handleGoogleSignup = async () => {
    try {
      setBackendError('');
      await loginWithGoogle();
    } catch (error: any) {
      console.error('Google signup error:', error);
      const errorMessage = extractErrorMessage(error);
      const friendlyError = getFriendlyErrorMessage(errorMessage);
      setBackendError(friendlyError);
      toast.error(friendlyError);
    }
  };

  // Redirect if already logged in
  useEffect(() => {
    if (state.isAuthenticated && !state.isLoading) {
      navigate('/dashboard');
    }
  }, [state.isAuthenticated, state.isLoading, navigate]);

  // Helper to show error
  const showError = (field: string) => touched[field] && errors[field];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex flex-col lg:flex-row items-center justify-center relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute inset-0 bg-[radial-gradient(transparent_1px,transparent_1px)] [background-size:18px_18px] opacity-40" />
      </div>

      {/* Left: Brand / Value props */}
      <div className="relative z-10 w-full lg:w-1/2 px-6 py-10 lg:px-16 lg:py-16">
        <div className="max-w-xl mx-auto">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center shadow-xl">
              <UserPlus className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-700 to-cyan-600 bg-clip-text text-transparent">
                Omni AI Finance
              </h1>
              <p className="text-xs text-slate-600 mt-1">Professional wealth & portfolio intelligence</p>
            </div>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold leading-tight mb-4">
            <span className="bg-gradient-to-r from-slate-900 to-blue-700 bg-clip-text text-transparent">
              Join the future of
            </span>{' '}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              smart investing
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 mb-6">
            Create your account and unlock AI-powered financial guidance, portfolio optimization, and actionable insights designed for serious investors.
          </p>

          {/* Compact 2x2 stats grid */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-3 border border-slate-200 shadow-sm">
              <div className="flex items-center space-x-2 mb-1">
                <Shield className="h-4 w-4 text-green-500" />
                <span className="text-xs font-semibold text-slate-800">Bank-level security</span>
              </div>
              <p className="text-xs text-slate-500">256-bit encryption, Keycloak SSO</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-3 border border-slate-200 shadow-sm">
              <div className="flex items-center space-x-2 mb-1">
                <Zap className="h-4 w-4 text-yellow-500" />
                <span className="text-xs font-semibold text-slate-800">Instant setup</span>
              </div>
              <p className="text-xs text-slate-500">Up and running in minutes</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-3 border border-slate-200 shadow-sm">
              <div className="flex items-center space-x-2 mb-1">
                <ChartLine className="h-4 w-4 text-blue-500" />
                <span className="text-xs font-semibold text-slate-800">AI analytics</span>
              </div>
              <p className="text-xs text-slate-500">Portfolio & risk intelligence</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-3 border border-slate-200 shadow-sm">
              <div className="flex items-center space-x-2 mb-1">
                <Building className="h-4 w-4 text-cyan-500" />
                <span className="text-xs font-semibold text-slate-800">Trusted globally</span>
              </div>
              <p className="text-xs text-slate-500">10,000+ investors onboard</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
            <div className="flex items-center space-x-1">
              <CheckCircle className="h-3 w-3 text-green-500" />
              <span>No credit card required</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-slate-400" />
            <div className="flex items-center space-x-1">
              <CheckCircle className="h-3 w-3 text-green-500" />
              <span>30-day free trial</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Registration form */}
      <div className="relative z-10 w-full lg:w-1/2 px-6 py-10 lg:px-12 lg:py-16 flex items-center justify-center">
        <div className="w-full max-w-xl">
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/60 px-6 py-7 sm:px-8 sm:py-8">
            <div className="mb-6">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-1">
                Create your account
              </h2>
              <p className="text-sm text-slate-600">
                A few quick details to personalize your experience.
              </p>
            </div>

            {/* ✅ Enhanced error display */}
            {(backendError || state.error) && (
              <div className="mb-5 p-4 bg-red-50 border border-red-200 rounded-xl">
                <div className="flex items-start space-x-3">
                  <XCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    {/* <p className="text-sm font-medium text-red-800 mb-1">Registration Failed</p> */}
                    <p className="text-xs sm:text-sm text-red-600">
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

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* First Name + Last Name */}
              <div className="grid grid-cols-1 md:grid-cols-2 md:gap-4 space-y-4 md:space-y-0">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-2">
                    First Name *
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <User className={`h-4 w-4 transition-colors ${showError('first_name') ? 'text-red-400' : 'text-slate-400 group-focus-within:text-blue-500'}`} />
                    </div>
                    <input
                      id="first_name"
                      name="first_name"
                      type="text"
                      value={formData.first_name}
                      onChange={handleChange}
                      onBlur={() => handleBlur('first_name')}
                      disabled={isSubmitting}
                      className={`w-full pl-9 pr-3 py-3 bg-white border rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                        showError('first_name')
                          ? 'border-red-300 focus:ring-red-500/40 focus:border-red-500'
                          : 'border-slate-200 focus:ring-blue-500/40 focus:border-blue-500'
                      }`}
                      placeholder="John"
                      required
                    />
                  </div>
                  {showError('first_name') && (
                    <div className="mt-1 flex items-center space-x-1">
                      <AlertCircle className="h-3 w-3 text-red-500" />
                      <p className="text-xs text-red-600">{errors.first_name}</p>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-2">
                    Last Name
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <User className={`h-4 w-4 transition-colors ${showError('last_name') ? 'text-red-400' : 'text-slate-400 group-focus-within:text-blue-500'}`} />
                    </div>
                    <input
                      id="last_name"
                      name="last_name"
                      type="text"
                      value={formData.last_name || ''}
                      onChange={handleChange}
                      onBlur={() => handleBlur('last_name')}
                      disabled={isSubmitting}
                      className={`w-full pl-9 pr-3 py-3 bg-white border rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                        showError('last_name')
                          ? 'border-red-300 focus:ring-red-500/40 focus:border-red-500'
                          : 'border-slate-200 focus:ring-blue-500/40 focus:border-blue-500'
                      }`}
                      placeholder="Doe"
                    />
                  </div>
                  {showError('last_name') && (
                    <div className="mt-1 flex items-center space-x-1">
                      <AlertCircle className="h-3 w-3 text-red-500" />
                      <p className="text-xs text-red-600">{errors.last_name}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-2">
                  Professional Email *
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <Mail className={`h-4 w-4 transition-colors ${showError('email') ? 'text-red-400' : 'text-slate-400 group-focus-within:text-blue-500'}`} />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={() => handleBlur('email')}
                    disabled={isSubmitting}
                    className={`w-full pl-9 pr-9 py-3 bg-white border rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                      showError('email')
                        ? 'border-red-300 focus:ring-red-500/40 focus:border-red-500'
                        : 'border-slate-200 focus:ring-blue-500/40 focus:border-blue-500'
                    }`}
                    placeholder="john.doe@company.com"
                    required
                  />
                  {isEmailValid && !showError('email') && (
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    </div>
                  )}
                </div>
                {showError('email') && (
                  <div className="mt-1 flex items-center space-x-1">
                    <AlertCircle className="h-3 w-3 text-red-500" />
                    <p className="text-xs text-red-600">{errors.email}</p>
                  </div>
                )}
              </div>

              {/* Password + Confirm Password */}
              <div className="grid grid-cols-1 md:grid-cols-2 md:gap-4 space-y-4 md:space-y-0">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-2">
                    Secure Password *
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <Lock className={`h-4 w-4 transition-colors ${showError('password') ? 'text-red-400' : 'text-slate-400 group-focus-within:text-blue-500'}`} />
                    </div>
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={handleChange}
                      onBlur={() => handleBlur('password')}
                      disabled={isSubmitting}
                      className={`w-full pl-9 pr-10 py-3 bg-white border rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                        showError('password')
                          ? 'border-red-300 focus:ring-red-500/40 focus:border-red-500'
                          : 'border-slate-200 focus:ring-blue-500/40 focus:border-blue-500'
                      }`}
                      placeholder="••••••••"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 transition-colors"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {showError('password') && (
                    <div className="mt-1 flex items-center space-x-1">
                      <AlertCircle className="h-3 w-3 text-red-500" />
                      <p className="text-xs text-red-600">{errors.password}</p>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-2">
                    Confirm Password *
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <Lock className={`h-4 w-4 transition-colors ${showError('confirmPassword') ? 'text-red-400' : 'text-slate-400 group-focus-within:text-blue-500'}`} />
                    </div>
                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={handleConfirmPasswordChange}
                      onBlur={() => handleBlur('confirmPassword')}
                      disabled={isSubmitting}
                      className={`w-full pl-9 pr-10 py-3 bg-white border rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                        showError('confirmPassword')
                          ? 'border-red-300 focus:ring-red-500/40 focus:border-red-500'
                          : 'border-slate-200 focus:ring-blue-500/40 focus:border-blue-500'
                      }`}
                      placeholder="••••••••"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 transition-colors"
                    >
                      {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {showError('confirmPassword') && (
                    <div className="mt-1 flex items-center space-x-1">
                      <AlertCircle className="h-3 w-3 text-red-500" />
                      <p className="text-xs text-red-600">{errors.confirmPassword}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Terms + CTA */}
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <input
                    id="terms"
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    disabled={isSubmitting}
                  />
                  <label htmlFor="terms" className="text-xs sm:text-sm text-slate-600">
                    I agree to the{' '}
                    <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
                      Terms of Service
                    </a>{' '}
                    and{' '}
                    <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
                      Privacy Policy
                    </a>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold text-sm sm:text-base hover:shadow-2xl hover:scale-[1.02] active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2 group"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      <span>Creating account...</span>
                    </>
                  ) : (
                    <>
                      <span>Start Free Trial</span>
                      <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Google OAuth Divider + Button */}
            <div className="mt-6">
              <div className="relative mb-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200" />
                </div>
                <div className="relative flex justify-center text-xs sm:text-sm">
                  <span className="px-3 bg-white text-slate-500">Or register with</span>
                </div>
              </div>

              <button 
                type="button"
                onClick={handleGoogleSignup}
                disabled={isSubmitting}
                className="w-full py-3 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:shadow-md transition-all duration-200 flex items-center justify-center space-x-3 group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24">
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

          {/* Sign in link */}
          <div className="mt-6 text-center">
            <p className="text-xs sm:text-sm text-slate-600">
              Already have an account?{' '}
              <Link to="/login" className="text-blue-600 hover:text-blue-700 font-semibold transition-colors underline">
                Sign in instead
              </Link>
            </p>
          </div>

          <div className="mt-5 flex items-center justify-center space-x-4 text-[11px] sm:text-xs text-slate-500">
            <a href="#" className="hover:text-slate-700 transition-colors">Privacy Policy</a>
            <div className="w-1 h-1 rounded-full bg-slate-400" />
            <a href="#" className="hover:text-slate-700 transition-colors">Terms of Service</a>
            <div className="w-1 h-1 rounded-full bg-slate-400" />
            <a href="#" className="hover:text-slate-700 transition-colors">Support</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
