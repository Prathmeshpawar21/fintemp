/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/api/subscriptionApi.ts
// Razorpay-only — Stripe removed

import api from './api';
import {
  PricingResponse,
  UserSubscriptionStatus,
  CreateCheckoutRequest,
  CreateCheckoutResponse,
  CancelSubscriptionRequest,
  CancelSubscriptionResponse,
  BillingPortalResponse,
  UsageLimits,
  UserFeaturesResponse,
  VerifySubscriptionRequest,
  VerifySubscriptionResponse,
} from '../types/subscription.types';

const BASE = '/subscription';

export const subscriptionApi = {

  // ─── Plans ──────────────────────────────────────────────────────────────────

  /**
   * GET /subscription/pricing
   * Fetch all active plans with INR pricing
   */
  getPricing: async (): Promise<PricingResponse> => {
    const response = await api.get<PricingResponse>(`${BASE}/pricing`);
    return response.data;
  },

  // ─── Status ─────────────────────────────────────────────────────────────────

  /**
   * GET /subscription/status
   * Get current user's subscription status, plan info, days remaining
   */
  getStatus: async (): Promise<UserSubscriptionStatus> => {
    const response = await api.get<UserSubscriptionStatus>(`${BASE}/status`);
    return response.data;
  },

  // ─── Checkout ───────────────────────────────────────────────────────────────

  /**
   * POST /subscription/checkout
   * Creates a Razorpay subscription and returns subscription_id + key_id
   * These are used to open the Razorpay JS SDK modal
   */
  createCheckout: async (
    data: CreateCheckoutRequest
  ): Promise<CreateCheckoutResponse> => {
    const response = await api.post<CreateCheckoutResponse>(
      `${BASE}/checkout`,
      {
        plan_id: data.plan_id,
        gateway: 'razorpay',          // ✅ always razorpay
      }
    );
    return response.data;
  },

  // ─── Verify Subscription ────────────────────────────────────────────────────

  /**
   * POST /subscription/razorpay/verify
   * ⚠️  CRITICAL — must be called after Razorpay handler fires
   * Verifies signature + activates subscription in DB
   */
  verifyRazorpaySubscription: async (
    data: VerifySubscriptionRequest
  ): Promise<VerifySubscriptionResponse> => {
    const response = await api.post<VerifySubscriptionResponse>(
      `${BASE}/razorpay/verify`,
      {
        razorpay_payment_id:      data.razorpay_payment_id,
        razorpay_subscription_id: data.razorpay_subscription_id,
        razorpay_signature:       data.razorpay_signature,
      }
    );
    return response.data;
  },

  // ─── Cancel ─────────────────────────────────────────────────────────────────

  /**
   * POST /subscription/cancel
   */
  cancelSubscription: async (
    data: CancelSubscriptionRequest
  ): Promise<CancelSubscriptionResponse> => {
    const response = await api.post<CancelSubscriptionResponse>(
      `${BASE}/cancel`,
      data
    );
    return response.data;
  },

  // ─── Billing Portal ─────────────────────────────────────────────────────────

  /**
   * GET /subscription/portal
   * Returns Razorpay billing portal URL (opens in new tab)
   */
  getBillingPortal: async (): Promise<BillingPortalResponse> => {
    const response = await api.get<BillingPortalResponse>(`${BASE}/portal`);
    return response.data;
  },

  // ─── Usage ──────────────────────────────────────────────────────────────────

  /**
   * GET /subscription/usage
   * Returns usage limits: transactions, AI queries, portfolio stocks
   */
  getUsage: async (): Promise<UsageLimits> => {
    const response = await api.get<UsageLimits>(`${BASE}/usage`);
    return response.data;
  },

  // ─── User Features ──────────────────────────────────────────────────────────

  /**
   * GET /user/features
   * Returns plan name + list of unlocked feature keys
   */
  getUserFeatures: async (): Promise<UserFeaturesResponse> => {
    const response = await api.get<UserFeaturesResponse>('/user/features');
    return response.data;
  },
};