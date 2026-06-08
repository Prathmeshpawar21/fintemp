/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/types/subscription.types.ts
// Razorpay-only — Stripe removed

export enum SubscriptionTier {
  FREE     = 'free',
  BASIC    = 'basic',
  STANDARD = 'standard',
  PRO      = 'pro',
}

export enum BillingCycle {
  MONTHLY = 'month',
  YEARLY  = 'year',
}

export enum SubscriptionStatus {
  ACTIVE                = 'active',
  CANCELLED             = 'cancelled',
  PAST_DUE              = 'past_due',
  TRIALING              = 'trialing',
  PENDING_CANCELLATION  = 'pending_cancellation',
  INCOMPLETE            = 'incomplete',
  PAUSED                = 'paused',
}

// ✅ Razorpay only — no Stripe
export enum PaymentGateway {
  RAZORPAY = 'razorpay',
}

// ─── User / Feature ───────────────────────────────────────────────────────────

export interface UserFeaturesResponse {
  plan: string;
  unlocked_features: string[];
  all_features: string[];
}

export type FeatureKey =
  | 'dashboard'
  | 'ai_advisor'
  | 'banks'
  | 'stocks'
  | 'budget'
  | 'goals'
  | 'analytics';

// ─── Plan ─────────────────────────────────────────────────────────────────────

export interface SubscriptionPlan {
  id: string;
  name: string;
  tier: SubscriptionTier;
  description: string | null;
  price: number;
  currency: string;
  billing_cycle: BillingCycle;
  features: string[];
  max_transactions: number;
  max_ai_queries: number;
  max_portfolio_tracking: number;
  razorpay_plan_id: string | null;   // ✅ Razorpay only
  is_active: boolean;
  is_popular: boolean;
  created_at: string;
  updated_at: string;
}

// ─── User Subscription ────────────────────────────────────────────────────────

export interface UserSubscription {
  id: string;
  user_id: string;
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  current_period_start: string | null;
  current_period_end: string | null;
  cancel_at_period_end: boolean;
  cancelled_at: string | null;
  trial_end: string | null;
  created_at: string;
}

export interface UserSubscriptionStatus {
  has_subscription: boolean;
  current_plan: SubscriptionPlan | null;
  subscription: UserSubscription | null;
  can_upgrade: boolean;
  days_remaining: number | null;
}

// ─── Pricing ──────────────────────────────────────────────────────────────────

export interface PricingResponse {
  plans: SubscriptionPlan[];
  currency: string;           // 'INR'
  currency_symbol: string;    // '₹'
}

// ─── Checkout ─────────────────────────────────────────────────────────────────

export interface CreateCheckoutRequest {
  plan_id: string;
  gateway: PaymentGateway;    // always 'razorpay'
  success_url?: string;       // optional — not used for JS SDK flow
  cancel_url?: string;        // optional — not used for JS SDK flow
}

// ✅ Backend returns these for Razorpay JS SDK
export interface CreateCheckoutResponse {
  checkout_url: string;                     // kept for type safety (unused in SDK flow)
  gateway: PaymentGateway;
  plan_id: string;
  amount: number;
  currency: string;
  razorpay_subscription_id: string;         // ✅ sub_XXXXXXXX
  razorpay_key_id: string;                  // ✅ rzp_live/test_XXXX
}

// ─── Verify Subscription ──────────────────────────────────────────────────────

export interface VerifySubscriptionRequest {
  razorpay_payment_id: string;
  razorpay_subscription_id: string;
  razorpay_signature: string;
}

export interface VerifySubscriptionResponse {
  status: string;
  message: string;
  plan_name: string;
  plan_tier: string;
  subscription_id: string;
  expires_at?: string;
}

// ─── Cancel ───────────────────────────────────────────────────────────────────

export interface CancelSubscriptionRequest {
  immediate: boolean;
  reason?: string;
}

export interface CancelSubscriptionResponse {
  success: boolean;
  message: string;
  cancelled_at: string | null;
  cancel_at_period_end: boolean;
  subscription_ends_at: string | null;
}

// ─── Billing Portal ───────────────────────────────────────────────────────────

export interface BillingPortalResponse {
  url: string;
  gateway: PaymentGateway;
}

// ─── Usage ────────────────────────────────────────────────────────────────────

export interface UsageLimits {
  plan_tier: SubscriptionTier;
  transactions_used: number;
  transactions_limit: number;
  transactions_remaining: number | null;
  ai_queries_used: number;
  ai_queries_limit: number;
  ai_queries_remaining: number | null;
  portfolio_stocks_count: number;
  portfolio_limit: number;
  portfolio_remaining: number | null;
  is_limit_reached: boolean;
}