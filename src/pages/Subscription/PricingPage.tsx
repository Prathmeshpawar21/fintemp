/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/pages/Subscription/PricingPage.tsx
// Razorpay-only — full revamp

import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Check,
  Sparkles,
  TrendingUp,
  Gem,
  Loader2,
  Crown,
  AlertCircle,
  BadgeCheck,
  Zap,
  CalendarClock,
  RefreshCw,
  ExternalLink,
} from 'lucide-react';

import { useAuth }         from '../../contexts/AuthContext';
import { useSubscription } from '../../hooks/useSubscription';
import { SubscriptionPlan, BillingCycle, SubscriptionStatus } from '../../types/subscription.types';
import { formatINR }       from '../../utils/gatewayUtils';
import toast               from 'react-hot-toast';

// ─── Plan visual config ────────────────────────────────────────────────────────

interface TierConfig {
  icon:       React.ElementType;
  iconBg:     string;
  iconColor:  string;
  btnClass:   string;
  checkColor: string;
  badge?:     string;
}

const TIER_CONFIG: Record<string, TierConfig> = {
  basic: {
    icon:       TrendingUp,
    iconBg:     'bg-blue-100',
    iconColor:  'text-blue-600',
    btnClass:   'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700',
    checkColor: 'text-blue-500',
  },
  standard: {
    icon:       Sparkles,
    iconBg:     'bg-purple-100',
    iconColor:  'text-purple-600',
    btnClass:   'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700',
    checkColor: 'text-purple-500',
    badge:      'Most Popular',
  },
  pro: {
    icon:       Gem,
    iconBg:     'bg-orange-100',
    iconColor:  'text-orange-600',
    btnClass:   'bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600',
    checkColor: 'text-orange-500',
    badge:      'Best Value',
  },
};

// ─── Sub-components ───────────────────────────────────────────────────────────

interface PlanCardProps {
  plan:           SubscriptionPlan;
  isCurrent:      boolean;
  isLoading:      boolean;
  canUpgrade:     boolean;
  onSelect:       (plan: SubscriptionPlan) => void;
}

const PlanCard: React.FC<PlanCardProps> = ({
  plan,
  isCurrent,
  isLoading,
  canUpgrade,
  onSelect,
}) => {
  const cfg   = TIER_CONFIG[plan.tier] ?? TIER_CONFIG.basic;
  const Icon  = cfg.icon;
  const badge = plan.is_popular ? (TIER_CONFIG[plan.tier]?.badge ?? 'Popular') : null;

  const btnDisabled = isLoading || isCurrent;

  const btnLabel = () => {
    if (isCurrent)  return 'Current Plan';
    if (isLoading)  return (
      <span className="flex items-center justify-center gap-2">
        <Loader2 className="w-4 h-4 animate-spin" />
        Processing…
      </span>
    );
    if (canUpgrade) return 'Upgrade Now';
    return 'Subscribe Now';
  };

  return (
    <div
      className={`
        relative flex flex-col bg-white rounded-2xl border transition-all duration-200
        ${isCurrent
          ? 'border-green-400 ring-2 ring-green-400 shadow-green-100 shadow-xl'
          : plan.is_popular
            ? 'border-purple-300 ring-2 ring-purple-400 shadow-purple-100 shadow-xl scale-[1.02]'
            : 'border-gray-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5'}
      `}
    >
      {/* Badge */}
      {badge && !isCurrent && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
          <span
            className={`
              px-3 py-1 rounded-full text-xs font-semibold text-white shadow
              ${cfg.btnClass}
            `}
          >
            {badge}
          </span>
        </div>
      )}

      {/* Current plan badge */}
      {isCurrent && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
          <span className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold text-white bg-green-500 shadow">
            <BadgeCheck className="w-3.5 h-3.5" />
            Active Plan
          </span>
        </div>
      )}

      <div className="p-6 flex flex-col flex-1">
        {/* Icon + Name */}
        <div className="flex items-center gap-3 mb-5">
          <div className={`p-2.5 rounded-xl ${cfg.iconBg}`}>
            <Icon className={`h-5 w-5 ${cfg.iconColor}`} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 leading-tight">{plan.name}</h3>
            {plan.description && (
              <p className="text-xs text-slate-500 mt-0.5 leading-snug">{plan.description}</p>
            )}
          </div>
        </div>

        {/* Price */}
        <div className="mb-5">
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-extrabold text-slate-900">
              {formatINR(plan.price)}
            </span>
            <span className="text-slate-500 text-sm font-medium">/month</span>
          </div>
          <p className="text-xs text-slate-400 mt-1">Billed monthly · Secure via Razorpay</p>
        </div>

        {/* CTA Button */}
        <button
          onClick={() => !btnDisabled && onSelect(plan)}
          disabled={btnDisabled}
          aria-label={`Select ${plan.name} plan`}
          className={`
            w-full py-2.5 rounded-xl font-semibold text-sm mb-6
            transition-all duration-200 focus:outline-none
            focus-visible:ring-2 focus-visible:ring-offset-2
            ${isCurrent
              ? 'bg-green-50 text-green-700 border border-green-300 cursor-default'
              : `${cfg.btnClass} text-white shadow hover:shadow-md disabled:opacity-60 disabled:cursor-not-allowed`
            }
          `}
        >
          {btnLabel()}
        </button>

        {/* Features */}
        <ul className="space-y-2.5 mt-auto">
          {plan.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <Check className={`h-4 w-4 mt-0.5 flex-shrink-0 ${cfg.checkColor}`} />
              <span className="text-sm text-slate-700 leading-snug">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

// ─── Usage Bar ─────────────────────────────────────────────────────────────────

interface UsageBarProps {
  label:     string;
  used:      number;
  limit:     number | null;
  color:     string;
}

const UsageBar: React.FC<UsageBarProps> = ({ label, used, limit, color }) => {
  const pct = limit ? Math.min((used / limit) * 100, 100) : 0;
  const isUnlimited = limit === null || limit === -1;

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs text-slate-600">
        <span>{label}</span>
        <span className="font-medium">
          {isUnlimited ? `${used} / ∞` : `${used} / ${limit}`}
        </span>
      </div>
      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
        {!isUnlimited && (
          <div
            className={`h-full rounded-full transition-all duration-500 ${color}`}
            style={{ width: `${pct}%` }}
          />
        )}
        {isUnlimited && (
          <div className={`h-full rounded-full ${color} opacity-30 w-full`} />
        )}
      </div>
    </div>
  );
};

// ─── Main Page ─────────────────────────────────────────────────────────────────

const PricingPage: React.FC = () => {
  const navigate        = useNavigate();
  const [searchParams]  = useSearchParams();
  const { state }       = useAuth();

  const {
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
    isCurrentPlan,
    hasActiveSub,
    daysRemaining,
    currentPlanName,
  } = useSubscription();

  const [cancelConfirm, setCancelConfirm] = useState(false);
  const [cancelling,    setCancelling]    = useState(false);

  // ── Initial data load ───────────────────────────────────────────────────────
  useEffect(() => {
    fetchPlans();
    if (state.isAuthenticated) {
      fetchStatus();
      fetchUsage();
    }
  }, [fetchPlans, fetchStatus, fetchUsage, state.isAuthenticated]);

  // ── Handle ?payment=success query param ────────────────────────────────────
  useEffect(() => {
    if (searchParams.get('payment') === 'success') {
      toast.success('🎉 Subscription activated! Enjoy premium features.');
      // clean URL without reload
      navigate('/pricing', { replace: true });
    }
  }, [searchParams, navigate]);

  // ── Filter: only active monthly paid plans ─────────────────────────────────
  const monthlyPlans = [...plans]
    .filter(p => p.billing_cycle === BillingCycle.MONTHLY && p.is_active && p.price > 0)
    .sort((a, b) => a.price - b.price);

  // ── Handlers ───────────────────────────────────────────────────────────────
  const handleSelectPlan = async (plan: SubscriptionPlan) => {
    if (!state.isAuthenticated) {
      navigate('/login', { state: { from: '/pricing', planId: plan.id } });
      return;
    }
    await subscribeToPlan(plan.id);
  };

  const handleCancel = async () => {
    try {
      setCancelling(true);
      await cancelSubscription(false, 'User requested cancellation');
      setCancelConfirm(false);
    } finally {
      setCancelling(false);
    }
  };

  // ── Subscription status badge ──────────────────────────────────────────────
  const subStatus = status?.subscription?.status;
  const isPendingCancel = subStatus === SubscriptionStatus.PENDING_CANCELLATION
    || status?.subscription?.cancel_at_period_end;

  // ── Loading skeleton ───────────────────────────────────────────────────────
  if (loading && plans.length === 0) {
    return (
      <div className="py-8 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8 space-y-3">
            <div className="h-8 bg-slate-200 rounded-lg w-56 mx-auto animate-pulse" />
            <div className="h-4 bg-slate-100 rounded w-80 mx-auto animate-pulse" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4 animate-pulse">
                <div className="flex gap-3 items-center">
                  <div className="w-10 h-10 bg-slate-200 rounded-xl" />
                  <div className="space-y-1 flex-1">
                    <div className="h-4 bg-slate-200 rounded w-24" />
                    <div className="h-3 bg-slate-100 rounded w-32" />
                  </div>
                </div>
                <div className="h-10 bg-slate-200 rounded w-28" />
                <div className="h-9 bg-slate-200 rounded-xl" />
                {[1, 2, 3, 4].map(j => (
                  <div key={j} className="h-3 bg-slate-100 rounded w-full" />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-8 px-4 min-h-full">
      <div className="max-w-5xl mx-auto space-y-8">

        {/* ── Header ─────────────────────────────────────────────────────── */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-xs font-semibold mb-3">
            <Zap className="w-3.5 h-3.5" />
            Powered by Razorpay · Secure Payments
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            Choose Your Plan
          </h1>
          <p className="text-slate-500 text-sm max-w-md mx-auto">
            Unlock AI-powered financial insights. Cancel anytime, no hidden fees.
          </p>
        </div>

        {/* ── Error Banner ────────────────────────────────────────────────── */}
        {error && (
          <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
            <button
              onClick={fetchPlans}
              className="ml-auto flex items-center gap-1 text-xs font-medium hover:underline"
            >
              <RefreshCw className="w-3 h-3" />
              Retry
            </button>
          </div>
        )}

        {/* ── Active Subscription Banner ───────────────────────────────────── */}
        {hasActiveSub && status?.current_plan && (
          <div className={`
            p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4
            ${isPendingCancel
              ? 'bg-amber-50 border-amber-200'
              : 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200'}
          `}>
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${isPendingCancel ? 'bg-amber-100' : 'bg-green-100'}`}>
                <Crown className={`w-4 h-4 ${isPendingCancel ? 'text-amber-600' : 'text-green-600'}`} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  {isPendingCancel ? '⚠️ Cancellation Scheduled' : `✅ Active: ${currentPlanName}`}
                </p>
                <div className="flex items-center gap-3 mt-0.5">
                  {daysRemaining !== null && (
                    <span className="flex items-center gap-1 text-xs text-slate-500">
                      <CalendarClock className="w-3 h-3" />
                      {daysRemaining} days remaining
                    </span>
                  )}
                  {isPendingCancel && (
                    <span className="text-xs text-amber-600 font-medium">
                      Access until period ends
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex gap-2 flex-wrap">
              <button
                onClick={openBillingPortal}
                className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-all"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Billing Portal
              </button>

              {!isPendingCancel && (
                <button
                  onClick={() => setCancelConfirm(true)}
                  className="text-xs font-medium px-3 py-2 rounded-lg bg-white border border-red-200 text-red-600 hover:bg-red-50 transition-all"
                >
                  Cancel Plan
                </button>
              )}
            </div>
          </div>
        )}

        {/* ── Plan Cards ──────────────────────────────────────────────────── */}
        {monthlyPlans.length === 0 && !loading ? (
          <div className="text-center py-16 text-slate-400">
            <Sparkles className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="text-sm">No active plans available right now.</p>
            <button
              onClick={fetchPlans}
              className="mt-3 text-xs text-blue-600 hover:underline flex items-center gap-1 mx-auto"
            >
              <RefreshCw className="w-3 h-3" /> Refresh
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            {monthlyPlans.map(plan => (
              <PlanCard
                key={plan.id}
                plan={plan}
                isCurrent={isCurrentPlan(plan.id)}
                isLoading={checkoutLoading === plan.id}
                canUpgrade={hasActiveSub && !isCurrentPlan(plan.id)}
                onSelect={handleSelectPlan}
              />
            ))}
          </div>
        )}

        {/* ── Usage Section (authenticated + has sub) ─────────────────────── */}
        {state.isAuthenticated && usage && hasActiveSub && (
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <Zap className="w-4 h-4 text-blue-500" />
              Your Usage This Period
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <UsageBar
                label="Transactions"
                used={usage.transactions_used}
                limit={usage.transactions_limit}
                color="bg-blue-500"
              />
              <UsageBar
                label="AI Queries"
                used={usage.ai_queries_used}
                limit={usage.ai_queries_limit}
                color="bg-purple-500"
              />
              <UsageBar
                label="Portfolio Stocks"
                used={usage.portfolio_stocks_count}
                limit={usage.portfolio_limit}
                color="bg-orange-500"
              />
            </div>
            {usage.is_limit_reached && (
              <p className="mt-3 text-xs text-amber-600 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 flex items-center gap-2">
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                You've reached your plan limits. Upgrade for more.
              </p>
            )}
          </div>
        )}

        {/* ── Footer ─────────────────────────────────────────────────────── */}
        <p className="text-center text-xs text-slate-400 pb-4">
          🔒 Payments secured by Razorpay · Cancel anytime · No hidden fees
        </p>
      </div>

      {/* ── Cancel Confirmation Modal ────────────────────────────────────── */}
      {cancelConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-red-100 rounded-xl">
                <AlertCircle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Cancel Subscription?</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  You'll keep access until the end of your billing period.
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-600 bg-slate-50 rounded-xl p-3">
              Your <strong>{currentPlanName}</strong> plan will remain active for the remaining
              {daysRemaining !== null ? ` ${daysRemaining} days` : ' billing period'}.
              You can resubscribe anytime.
            </p>

            <div className="flex gap-3 pt-1">
              <button
                onClick={() => setCancelConfirm(false)}
                disabled={cancelling}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50 transition-all"
              >
                Keep Plan
              </button>
              <button
                onClick={handleCancel}
                disabled={cancelling}
                className="flex-1 py-2.5 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-700 transition-all disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {cancelling ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Cancelling…
                  </>
                ) : 'Yes, Cancel'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PricingPage;