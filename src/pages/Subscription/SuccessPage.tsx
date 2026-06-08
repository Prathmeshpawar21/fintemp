/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/pages/Subscription/SuccessPage.tsx
// Razorpay-only — full revamp with status polling

import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate }    from 'react-router-dom';
import {
  CheckCircle2,
  Crown,
  ArrowRight,
  Loader2,
  CalendarClock,
  Zap,
  RefreshCw,
  Sparkles,
  BadgeCheck,
} from 'lucide-react';

import { useSubscription }       from '../../hooks/useSubscription';
import { useAuth }               from '../../contexts/AuthContext';
import { SubscriptionPlan }      from '../../types/subscription.types';
import { formatINR }             from '../../utils/gatewayUtils';

// ─── How long to poll before giving up (ms) ──────────────────────────────────
const POLL_INTERVAL_MS  = 2500;
const POLL_MAX_ATTEMPTS = 6;

// ─── Tier gradient config ─────────────────────────────────────────────────────
const TIER_GRADIENT: Record<string, string> = {
  basic:    'from-blue-500 to-cyan-500',
  standard: 'from-purple-500 to-pink-500',
  pro:      'from-orange-500 to-rose-500',
};

// ─── Component ────────────────────────────────────────────────────────────────
const SuccessPage: React.FC = () => {
  const navigate                      = useNavigate();
  const { refreshFeatures }           = useAuth();
  const { fetchStatus, status, usage, fetchUsage } = useSubscription();

  const [polling,      setPolling]      = useState(true);
  const [attempts,     setAttempts]     = useState(0);
  const [activePlan,   setActivePlan]   = useState<SubscriptionPlan | null>(null);
  const [confirmed,    setConfirmed]    = useState(false);

  // ── Poll subscription status until active ──────────────────────────────────
  // Razorpay webhook can lag slightly — we poll until confirmed [web:34]
  const pollStatus = useCallback(async () => {
    try {
      await fetchStatus();
    } catch {
      // silent — keep polling
    }
  }, [fetchStatus]);

  useEffect(() => {
    pollStatus();
  }, []);

  useEffect(() => {
    if (!polling) return;

    // Already confirmed active
    if (
      status?.has_subscription &&
      status?.subscription?.status === 'active' &&
      status?.current_plan
    ) {
      setActivePlan(status.current_plan);
      setConfirmed(true);
      setPolling(false);
      fetchUsage();
      refreshFeatures();
      return;
    }

    // Max attempts reached — show fallback UI
    if (attempts >= POLL_MAX_ATTEMPTS) {
      setPolling(false);
      return;
    }

    // Schedule next poll
    const timer = setTimeout(() => {
      setAttempts(prev => prev + 1);
      pollStatus();
    }, POLL_INTERVAL_MS);

    return () => clearTimeout(timer);
  }, [status, polling, attempts, pollStatus, fetchUsage, refreshFeatures]);

  const gradient  = TIER_GRADIENT[activePlan?.tier ?? 'basic'];
  const expiresAt = status?.subscription?.current_period_end;

  const formatDate = (iso: string | null | undefined) => {
    if (!iso) return null;
    return new Intl.DateTimeFormat('en-IN', {
      day:   'numeric',
      month: 'long',
      year:  'numeric',
    }).format(new Date(iso));
  };

  // ── Loading / Polling State ────────────────────────────────────────────────
  if (polling) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center px-4">
        <div className="max-w-sm w-full bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/60 p-8 text-center space-y-5">
          {/* Animated logo ring */}
          <div className="relative mx-auto w-20 h-20">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 animate-spin opacity-20" />
            <div className="absolute inset-1 rounded-full bg-white flex items-center justify-center">
              <Loader2 className="w-9 h-9 text-blue-600 animate-spin" />
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900">Activating Your Plan…</h2>
            <p className="text-sm text-slate-500 mt-1">
              Verifying payment with Razorpay. This takes a moment.
            </p>
          </div>

          {/* Progress dots */}
          <div className="flex justify-center gap-1.5">
            {Array.from({ length: POLL_MAX_ATTEMPTS }).map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i < attempts ? 'w-4 bg-blue-500' : 'w-1.5 bg-slate-200'
                }`}
              />
            ))}
          </div>

          <p className="text-xs text-slate-400">
            Do not close this window
          </p>
        </div>
      </div>
    );
  }

  // ── Fallback: polling timed out but payment likely went through ────────────
  if (!confirmed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/60 p-8 text-center space-y-5">
          <div className="mx-auto w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center">
            <RefreshCw className="w-8 h-8 text-amber-600" />
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900">Payment Processing</h2>
            <p className="text-sm text-slate-500 mt-2 leading-relaxed">
              Your payment was received by Razorpay. Subscription activation may
              take a minute. Check your dashboard — it should reflect shortly.
            </p>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-700 text-left">
            💡 If your plan doesn't appear within 5 minutes, contact support with
            your Razorpay payment ID.
          </div>

          <div className="flex flex-col gap-3 pt-1">
            <button
              onClick={() => { pollStatus(); setAttempts(0); setPolling(true); }}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold text-sm hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Check Again
            </button>
            <button
              onClick={() => navigate('/dashboard')}
              className="w-full py-3 bg-slate-100 text-slate-700 rounded-xl font-semibold text-sm hover:bg-slate-200 transition-all"
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Success State ──────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center px-4 py-10">
      <div className="max-w-md w-full space-y-5">

        {/* Main Card */}
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/60 overflow-hidden">

          {/* Gradient header */}
          <div className={`bg-gradient-to-r ${gradient} p-6 text-center text-white`}>
            <div className="mx-auto w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-3 shadow-inner">
              <CheckCircle2 className="w-9 h-9 text-white drop-shadow" />
            </div>
            <h1 className="text-2xl font-bold">Payment Successful!</h1>
            <p className="text-white/80 text-sm mt-1">
              Welcome to <strong>{activePlan?.name ?? 'Premium'}</strong>
            </p>
          </div>

          {/* Plan details */}
          <div className="p-6 space-y-4">

            {/* Plan summary row */}
            <div className="flex items-center justify-between bg-slate-50 rounded-xl px-4 py-3">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg bg-gradient-to-r ${gradient}`}>
                  <Crown className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    {activePlan?.name} Plan
                  </p>
                  <p className="text-xs text-slate-500 capitalize">
                    {activePlan?.tier} tier
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-slate-900">
                  {activePlan ? formatINR(activePlan.price) : '—'}/mo
                </p>
                <span className="inline-flex items-center gap-1 text-xs text-green-600 font-medium">
                  <BadgeCheck className="w-3.5 h-3.5" />
                  Active
                </span>
              </div>
            </div>

            {/* Expiry */}
            {expiresAt && (
              <div className="flex items-center gap-2 text-xs text-slate-500 bg-blue-50 border border-blue-100 rounded-xl px-3 py-2">
                <CalendarClock className="w-4 h-4 text-blue-500 flex-shrink-0" />
                <span>
                  Next billing on{' '}
                  <strong className="text-slate-700">{formatDate(expiresAt)}</strong>
                </span>
              </div>
            )}

            {/* Features unlocked */}
            {activePlan?.features && activePlan.features.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-purple-500" />
                  Unlocked Features
                </p>
                <ul className="grid grid-cols-1 gap-1.5">
                  {activePlan.features.slice(0, 5).map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                  {activePlan.features.length > 5 && (
                    <li className="text-xs text-slate-400 pl-5">
                      +{activePlan.features.length - 5} more features
                    </li>
                  )}
                </ul>
              </div>
            )}

            {/* Usage snapshot */}
            {usage && (
              <div className="grid grid-cols-3 gap-2 pt-1">
                {[
                  { label: 'Transactions',  value: usage.transactions_limit  === -1 ? '∞' : usage.transactions_limit,  color: 'text-blue-600'   },
                  { label: 'AI Queries',    value: usage.ai_queries_limit    === -1 ? '∞' : usage.ai_queries_limit,    color: 'text-purple-600' },
                  { label: 'Stocks',        value: usage.portfolio_limit     === -1 ? '∞' : usage.portfolio_limit,     color: 'text-orange-600' },
                ].map(({ label, value, color }) => (
                  <div
                    key={label}
                    className="bg-slate-50 rounded-xl p-2.5 text-center"
                  >
                    <p className={`text-lg font-bold ${color}`}>{value}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => navigate('/dashboard')}
            className={`
              w-full py-3.5 rounded-xl font-semibold text-white text-sm
              bg-gradient-to-r ${gradient}
              hover:shadow-lg transition-all flex items-center justify-center gap-2
            `}
          >
            Go to Dashboard
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => navigate('/advisor')}
            className="w-full py-3.5 rounded-xl font-semibold text-sm bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
          >
            <Zap className="w-4 h-4 text-purple-500" />
            Try AI Advisor Now
          </button>
        </div>

        {/* Support note */}
        <p className="text-center text-xs text-slate-400">
          A confirmation email has been sent via Razorpay.{' '}
          <span
            className="text-blue-500 cursor-pointer hover:underline"
            onClick={() => navigate('/settings')}
          >
            Manage billing
          </span>
        </p>
      </div>
    </div>
  );
};

export default SuccessPage;