/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/hooks/useSubscription.ts
// Razorpay-only — full revamp

import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

import { subscriptionApi } from '../api/subscriptionApi';
import { paymentApi, CreateOrderRequest } from '../api/paymentApi';
import {
  SubscriptionPlan,
  UserSubscriptionStatus,
  UsageLimits,
  CancelSubscriptionRequest,
  PaymentGateway,
} from '../types/subscription.types';
import {
  loadRazorpayScript,
  RazorpayOptions,
  RazorpayPaymentResponse,
  rupeesToPaise,
} from '../utils/gatewayUtils';
import { useAuth } from '../contexts/AuthContext';

// ─── Internal error sentinel ─────────────────────────────────────────────────
const USER_CANCELLED = '__user_cancelled__';

// ─── Hook Return Type ─────────────────────────────────────────────────────────
export interface UseSubscriptionReturn {
  // State
  plans:              SubscriptionPlan[];
  status:             UserSubscriptionStatus | null;
  usage:              UsageLimits | null;
  loading:            boolean;
  checkoutLoading:    string | null;   // planId currently being processed
  error:              string | null;

  // Subscription actions
  fetchPlans:         () => Promise<void>;
  fetchStatus:        () => Promise<void>;
  fetchUsage:         () => Promise<void>;
  subscribeToPlan:    (planId: string) => Promise<void>;
  cancelSubscription: (immediate?: boolean, reason?: string) => Promise<void>;
  openBillingPortal:  () => Promise<void>;

  // One-time payment action
  makeOneTimePayment: (req: CreateOrderRequest) => Promise<void>;

  // Helpers
  isCurrentPlan:      (planId: string) => boolean;
  hasActiveSub:       boolean;
  daysRemaining:      number | null;
  currentPlanName:    string;
}

// ─────────────────────────────────────────────────────────────────────────────
export const useSubscription = (): UseSubscriptionReturn => {
  const navigate       = useNavigate();
  const { refreshFeatures } = useAuth();

  const [plans,           setPlans]           = useState<SubscriptionPlan[]>([]);
  const [status,          setStatus]          = useState<UserSubscriptionStatus | null>(null);
  const [usage,           setUsage]           = useState<UsageLimits | null>(null);
  const [loading,         setLoading]         = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState<string | null>(null);
  const [error,           setError]           = useState<string | null>(null);

  // Prevent stale closures during async Razorpay handler
  const statusRef = useRef(status);
  useEffect(() => { statusRef.current = status; }, [status]);

  // ─── Helpers ───────────────────────────────────────────────────────────────

  const extractMessage = (err: any, fallback: string): string =>
    err?.response?.data?.detail ||
    err?.response?.data?.message ||
    err?.message ||
    fallback;

  const isCurrentPlan = useCallback(
    (planId: string) => status?.subscription?.plan?.id === planId,
    [status]
  );

  const hasActiveSub = Boolean(
    status?.has_subscription &&
    status?.subscription?.status === 'active'
  );

  const daysRemaining  = status?.days_remaining ?? null;
  const currentPlanName = status?.current_plan?.name ?? 'Free';

  // ─── Fetch Plans ───────────────────────────────────────────────────────────

  const fetchPlans = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await subscriptionApi.getPricing();
      setPlans(data.plans);
    } catch (err: any) {
      const msg = extractMessage(err, 'Failed to fetch plans');
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  // ─── Fetch Status ──────────────────────────────────────────────────────────

  const fetchStatus = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await subscriptionApi.getStatus();
      setStatus(data);
    } catch (err: any) {
      const msg = extractMessage(err, 'Failed to fetch subscription status');
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  // ─── Fetch Usage ───────────────────────────────────────────────────────────

  const fetchUsage = useCallback(async () => {
    try {
      const data = await subscriptionApi.getUsage();
      setUsage(data);
    } catch (err: any) {
      console.error('Failed to fetch usage:', err);
    }
  }, []);

  // ─── Subscribe to Plan (Razorpay JS SDK) ───────────────────────────────────

  const subscribeToPlan = useCallback(
    async (planId: string) => {
      setCheckoutLoading(planId);
      setError(null);

      try {
        // ── STEP 1: Create checkout session on backend ─────────────────────
        const checkoutRes = await subscriptionApi.createCheckout({
          plan_id: planId,
          gateway: PaymentGateway.RAZORPAY,
        });

        // Validate backend returned required fields
        if (!checkoutRes.razorpay_subscription_id || !checkoutRes.razorpay_key_id) {
          throw new Error(
            'Backend did not return razorpay_subscription_id or razorpay_key_id. ' +
            'Check your /subscription/checkout response.'
          );
        }

        // ── STEP 2: Load Razorpay JS SDK ───────────────────────────────────
        const sdkLoaded = await loadRazorpayScript();
        if (!sdkLoaded) {
          throw new Error(
            'Could not load Razorpay SDK. Please check your internet connection.'
          );
        }

        // ── STEP 3: Get user prefill data from localStorage ────────────────
        let prefillName  = '';
        let prefillEmail = '';
        try {
          const storedUser = localStorage.getItem('user');
          if (storedUser) {
            const u     = JSON.parse(storedUser);
            prefillName  = u.full_name || `${u.first_name || ''} ${u.last_name || ''}`.trim();
            prefillEmail = u.email || '';
          }
        } catch {
          // silently ignore parse errors
        }

        // ── STEP 4: Open Razorpay modal ────────────────────────────────────
        await new Promise<void>((resolve, reject) => {
          const options: RazorpayOptions = {
            key:             checkoutRes.razorpay_key_id,
            subscription_id: checkoutRes.razorpay_subscription_id,
            name:            'AI Finance Advisor',
            description:     'Premium Subscription — Razorpay',
            prefill: {
              name:  prefillName,
              email: prefillEmail,
            },
            theme: { color: '#3B82F6' },
            modal: {
              escape:          false,
              backdropclose:   false,
              confirm_close:   true,
              ondismiss: ()  => reject(new Error(USER_CANCELLED)),
            },

            // ── STEP 5: Handler fires after user pays ──────────────────────
            handler: async (paymentResponse: RazorpayPaymentResponse) => {
              try {
                // ⚠️ CRITICAL: verify on backend — do NOT trust Razorpay UI alone
                await subscriptionApi.verifyRazorpaySubscription({
                  razorpay_payment_id:      paymentResponse.razorpay_payment_id,
                  razorpay_subscription_id: paymentResponse.razorpay_subscription_id ?? '',
                  razorpay_signature:       paymentResponse.razorpay_signature,
                });
                resolve();
              } catch (verifyErr: any) {
                reject(verifyErr);
              }
            },
          };

          const rzp = new window.Razorpay(options);

          rzp.on('payment.failed', (failResponse) => {
            reject(
              new Error(
                failResponse?.error?.description || 'Payment failed. Please try again.'
              )
            );
          });

          rzp.open();
        });

        // ── STEP 6: All good — refresh state + navigate ───────────────────
        toast.success('🎉 Subscription activated! Welcome to premium.');
        await Promise.all([fetchStatus(), fetchUsage(), refreshFeatures()]);
        navigate('/subscription/success');

      } catch (err: any) {
        if (err.message === USER_CANCELLED) {
          toast('Payment cancelled.', { icon: '↩️' });
        } else {
          const msg = extractMessage(err, 'Payment failed. Please try again.');
          setError(msg);
          toast.error(msg);
        }
      } finally {
        setCheckoutLoading(null);
      }
    },
    [fetchStatus, fetchUsage, refreshFeatures, navigate]
  );

  // ─── One-Time Payment (Razorpay Order Flow) ────────────────────────────────

  const makeOneTimePayment = useCallback(
    async (req: CreateOrderRequest) => {
      setLoading(true);
      setError(null);

      try {
        // ── STEP 1: Create order ───────────────────────────────────────────
        const orderRes = await paymentApi.createOrder(req);

        if (!orderRes.key_id || !orderRes.order_id) {
          throw new Error('Backend did not return key_id or order_id.');
        }

        // ── STEP 2: Load SDK ───────────────────────────────────────────────
        const sdkLoaded = await loadRazorpayScript();
        if (!sdkLoaded) throw new Error('Could not load Razorpay SDK.');

        // ── STEP 3: Open modal ─────────────────────────────────────────────
        await new Promise<void>((resolve, reject) => {
          const options: RazorpayOptions = {
            key:         orderRes.key_id,
            order_id:    orderRes.order_id,
            amount:      rupeesToPaise(orderRes.amount), // convert to paise
            currency:    orderRes.currency ?? 'INR',
            name:        'AI Finance Advisor',
            description: req.service_description ?? 'One-time Payment',
            prefill: {
              name:  orderRes.user_name,
              email: orderRes.user_email,
            },
            theme: { color: '#3B82F6' },
            modal: {
              escape:        false,
              backdropclose: false,
              confirm_close: true,
              ondismiss:     () => reject(new Error(USER_CANCELLED)),
            },

            // ── STEP 4: Verify after payment ───────────────────────────────
            handler: async (paymentResponse: RazorpayPaymentResponse) => {
              try {
                // ⚠️ CRITICAL: always verify on backend
                await paymentApi.verifyPayment({
                  razorpay_order_id:   paymentResponse.razorpay_order_id ?? '',
                  razorpay_payment_id: paymentResponse.razorpay_payment_id,
                  razorpay_signature:  paymentResponse.razorpay_signature,
                });
                resolve();
              } catch (verifyErr: any) {
                reject(verifyErr);
              }
            },
          };

          const rzp = new window.Razorpay(options);

          rzp.on('payment.failed', (failResponse) => {
            reject(
              new Error(failResponse?.error?.description || 'Payment failed.')
            );
          });

          rzp.open();
        });

        toast.success('✅ Payment successful!');

      } catch (err: any) {
        if (err.message === USER_CANCELLED) {
          toast('Payment cancelled.', { icon: '↩️' });
        } else {
          const msg = extractMessage(err, 'Payment failed. Please try again.');
          setError(msg);
          toast.error(msg);
        }
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // ─── Cancel Subscription ───────────────────────────────────────────────────

  const cancelSubscription = useCallback(
    async (immediate = false, reason?: string) => {
      try {
        setLoading(true);
        setError(null);
        const request: CancelSubscriptionRequest = { immediate, reason };
        const response = await subscriptionApi.cancelSubscription(request);
        toast.success(response.message || 'Subscription cancelled.');
        await fetchStatus();
      } catch (err: any) {
        const msg = extractMessage(err, 'Failed to cancel subscription.');
        setError(msg);
        toast.error(msg);
        throw err; // re-throw so UI can handle if needed
      } finally {
        setLoading(false);
      }
    },
    [fetchStatus]
  );

  // ─── Billing Portal ────────────────────────────────────────────────────────

  const openBillingPortal = useCallback(async () => {
    try {
      setLoading(true);
      const response = await subscriptionApi.getBillingPortal();
      window.open(response.url, '_blank', 'noopener,noreferrer');
    } catch (err: any) {
      const msg = extractMessage(err, 'Failed to open billing portal.');
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  // ─── Return ────────────────────────────────────────────────────────────────

  return {
    plans,
    status,
    usage,
    loading,
    checkoutLoading,
    error,
    fetchPlans,
    fetchStatus,
    fetchUsage,
    subscribeToPlan,
    cancelSubscription,
    openBillingPortal,
    makeOneTimePayment,
    isCurrentPlan,
    hasActiveSub,
    daysRemaining,
    currentPlanName,
  };
};