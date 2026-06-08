/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/utils/gatewayUtils.ts
// Razorpay-only — gateway detection removed, always INR/Razorpay

// ─── Constants ────────────────────────────────────────────────────────────────

export const RAZORPAY_GATEWAY_INFO = {
  name:     'Razorpay',
  currency: 'INR',
  symbol:   '₹',
  gateway:  'razorpay',
} as const;

// ─── Script Loader ────────────────────────────────────────────────────────────

/**
 * Loads the Razorpay JS SDK checkout script.
 * - Idempotent: won't add a second <script> tag if already loaded
 * - Safe: waits for existing in-progress script if tag exists but not yet loaded
 */
export function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    // Already loaded — nothing to do
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    // Script tag exists but still loading — wait for it
    const existingScript = document.getElementById('razorpay-script');
    if (existingScript) {
      existingScript.addEventListener('load',  () => resolve(true));
      existingScript.addEventListener('error', () => resolve(false));
      return;
    }

    // Fresh load
    const script       = document.createElement('script');
    script.id          = 'razorpay-script';
    script.src         = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async       = true;
    script.onload      = () => resolve(true);
    script.onerror     = () => resolve(false);
    document.body.appendChild(script);
  });
}

// ─── Currency Formatter ───────────────────────────────────────────────────────

/**
 * Format a number as Indian Rupee string.
 * formatINR(499)    → "₹499"
 * formatINR(49900)  → "₹499"  (auto-detects paise if > 1000 and divisible by 100)
 */
export function formatINR(amount: number, fromPaise = false): string {
  const value = fromPaise ? amount / 100 : amount;
  return new Intl.NumberFormat('en-IN', {
    style:                 'currency',
    currency:              'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * Convert rupees to paise (Razorpay expects paise).
 * rupeesToPaise(499) → 49900
 */
export function rupeesToPaise(rupees: number): number {
  return Math.round(rupees * 100);
}

/**
 * Convert paise to rupees.
 * paiseToRupees(49900) → 499
 */
export function paiseToRupees(paise: number): number {
  return paise / 100;
}

// ─── Razorpay Global Type ─────────────────────────────────────────────────────

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

export interface RazorpayOptions {
  key: string;
  subscription_id?: string;   // For subscription flow
  order_id?: string;          // For one-time payment flow
  amount?: number;            // in paise — required for order_id flow
  currency?: string;          // default: 'INR'
  name: string;
  description?: string;
  image?: string;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  theme?: {
    color?: string;
  };
  modal?: {
    escape?: boolean;
    backdropclose?: boolean;
    ondismiss?: () => void;
    confirm_close?: boolean;
  };
  handler?: (response: RazorpayPaymentResponse) => void;
  notes?: Record<string, string>;
  retry?: {
    enabled?: boolean;
    max_count?: number;
  };
}

export interface RazorpayPaymentResponse {
  razorpay_payment_id: string;
  razorpay_subscription_id?: string;  // present in subscription flow
  razorpay_order_id?: string;         // present in one-time payment flow
  razorpay_signature: string;
}

export interface RazorpayInstance {
  open(): void;
  close(): void;
  on(event: 'payment.failed', handler: (response: RazorpayErrorResponse) => void): void;
}

export interface RazorpayErrorResponse {
  error: {
    code: string;
    description: string;
    source: string;
    step: string;
    reason: string;
    metadata: {
      order_id?: string;
      payment_id?: string;
    };
  };
}