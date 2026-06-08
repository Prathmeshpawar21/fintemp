/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/types/auth.types.ts

// User roles matching backend enum
export type UserRole = 'free' | 'premium' | 'admin';

// Risk appetite matching backend enum
export type RiskAppetite = 'conservative' | 'moderate' | 'aggressive';

// Employment type matching backend enum
export type EmploymentType = 'salaried' | 'self_employed' | 'business' | 'freelancer' | 'retired' | 'student';

// ✅ UPDATED: Base user interface with first_name, last_name
export interface UserBase {
  email: string;
  first_name: string;
  last_name?: string;
  date_of_birth?: string;
}

// ✅ UPDATED: User registration request
export interface UserCreate extends UserBase {
  password: string;
  keycloak_id?: string;
}

// User login request
export interface UserLogin {
  email: string;
  password: string;
}

// ✅ UPDATED: User update request
export interface UserUpdate {
  first_name?: string;
  last_name?: string;
  date_of_birth?: string;
  pan_card?: string;
}

// Password change request
export interface UserPasswordUpdate {
  current_password: string;
  new_password: string;
  confirm_password: string;
}

// ✅ UPDATED: User response from backend
export interface UserResponse {
  id: string;
  email: string;
  first_name: string;
  last_name?: string;
  full_name?: string;  // Computed from backend
  date_of_birth?: string;
  keycloak_id?: string;
  pan_card?: string;
  role: UserRole;
  is_active: boolean;
  is_verified: boolean;
  email_verified: boolean;
  subscription_tier: string;
  subscription_expires_at?: string;
  consultation_count: number;
  last_login_at?: string;
  
  // ✅ NEW: OAuth fields
  oauth_provider?: string;
  oauth_provider_id?: string;
  profile_picture?: string;
}

// Financial profile interfaces
export interface FinancialProfileBase {
  monthly_income?: number;
  annual_income?: number;
  other_income?: number;
  employment_type?: EmploymentType;
}

export interface FinancialProfileCreate extends FinancialProfileBase {
  user_id: string;
  dependents_count?: number;
  marital_status?: string;
  home_ownership?: string;
  risk_appetite?: RiskAppetite;
}

export interface FinancialProfileResponse extends FinancialProfileBase {
  id: string;
  user_id: string;
  total_assets: number;
  total_liabilities: number;
  net_worth: number;
  emergency_fund_months: number;
  emergency_fund_amount: number;
  tax_regime: string;
  tax_slab?: string;
  dependents_count: number;
  marital_status?: string;
  home_ownership?: string;
  risk_appetite: string;
  financial_goals?: string[];
  investment_experience?: string;
  profile_completion_percentage: number;
  onboarding_completed: boolean;
}

// Complete user profile
export interface UserProfile {
  user: UserResponse;
  financial_profile?: FinancialProfileResponse;
}

// Login response
export interface LoginResponse {
  access_token: string;
  token_type: string;
  user: UserResponse;
}

// ✅ NEW: OAuth types
export interface OAuthLoginRequest {
  provider: string;
  redirect_uri?: string;
}

export interface OAuthCallbackRequest {
  code: string;
  state?: string;
}

export interface OAuthUrlResponse {
  auth_url: string;
  state: string;
}

// Auth state for React context
export interface AuthState {
  user: UserResponse | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}
