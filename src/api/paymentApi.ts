/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/api/paymentApi.ts
// Razorpay-only — Stripe removed

import api from './api';

// ─── Request / Response Types ─────────────────────────────────────────────────

export interface CreateOrderRequest {
  amount: number;
  currency?: string;          // default: 'INR'
  service_type?: string;      // e.g. 'subscription' | 'one_time'
  service_description?: string;
}

export interface CreateOrderResponse {
  order_id: string;           // Razorpay order_id (order_XXXXXX)
  key_id: string;             // rzp_live/test_XXXXXX
  amount: number;             // in paise (e.g. 49900 for ₹499)
  currency: string;           // 'INR'
  payment_order_id: string;   // internal DB uuid
  user_name: string;
  user_email: string;
}

export interface PaymentVerificationRequest {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

export interface PaymentVerificationResponse {
  status: string;             // 'success'
  message: string;
  payment_order_id: string;
  payment_id: string;
  product_type?: string;
  amount: number;
  payment_date: string;
}

export interface PaymentHistoryItem {
  id: string;
  order_id: string;
  payment_id: string;
  amount: number;
  currency: string;
  status: string;
  payment_gateway: string;
  plan_name: string;
  created_at: string;
}

export interface PaymentHistoryResponse {
  success: boolean;
  payments: PaymentHistoryItem[];
  total: number;
}

// ─── API ──────────────────────────────────────────────────────────────────────

export const paymentApi = {

  /**
   * STEP 2 — Create Razorpay order
   * POST /payment/razorpay/create-order
   */
  createOrder: async (data: CreateOrderRequest): Promise<CreateOrderResponse> => {
    const response = await api.post<CreateOrderResponse>(
      '/payment/razorpay/create-order',
      {
        ...data,
        currency: data.currency ?? 'INR',
        gateway: 'razorpay',
      }
    );
    return response.data;
  },

  /**
   * STEP 4 — Verify Razorpay payment signature (CRITICAL — always call this)
   * POST /payment/razorpay/verify
   */
  verifyPayment: async (
    data: PaymentVerificationRequest
  ): Promise<PaymentVerificationResponse> => {
    const response = await api.post<PaymentVerificationResponse>(
      '/payment/razorpay/verify',
      data
    );
    return response.data;
  },

  /**
   * STEP 5 — Payment history
   * GET /payment/history
   */
  getHistory: async (limit: number = 20): Promise<PaymentHistoryResponse> => {
    const response = await api.get<PaymentHistoryResponse>(
      `/payment/history?limit=${limit}`
    );
    return response.data;
  },
};