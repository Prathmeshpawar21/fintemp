/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/components/common/SubscriptionGuard.tsx

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  Lock,
  Crown,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Gem,
  CheckCircle2,
} from 'lucide-react';

// ── Tier hierarchy ─────────────────────────────────────────────────────────
// Higher number = more access. User's level must be >= required level.
const TIER_LEVEL: Record<string, number> = {
  free:     0,
  basic:    1,
  standard: 2,
  pro:      3,
};

// ── Plan display config ────────────────────────────────────────────────────
const TIER_CONFIG: Record<
  string,
  {
    icon: React.ElementType;
    iconBg: string;
    iconColor: string;
    badgeBg: string;
    badgeText: string;
    btnClass: string;
    name: string;
    perks: string[];
  }
> = {
  basic: {
    icon: TrendingUp,
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-600',
    badgeBg: 'bg-blue-50 border-blue-200',
    badgeText: 'text-blue-700',
    // btnClass: 'bg-blue-600 hover:bg-blue-700',
    btnClass: 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg',
    name: 'Basic',
    perks: [
      'AI Finance Advisor',
      'Smart expense categorisation',
      'Personalised financial insights',
    ],
  },
  standard: {
    icon: Sparkles,
    iconBg: 'bg-violet-50',
    iconColor: 'text-violet-600',
    badgeBg: 'bg-violet-50 border-violet-200',
    badgeText: 'text-violet-700',
    // btnClass: 'bg-violet-600 hover:bg-violet-700',
    btnClass: 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg',
    name: 'Standard',
    perks: [
      'Everything in Basic',
      'Transaction tracking & history',
      'Bank statement uploads',
      'Zerodha portfolio integration',
    ],
  },
  pro: {
    icon: Gem,
    iconBg: 'bg-orange-50',
    iconColor: 'text-orange-600',
    badgeBg: 'bg-orange-50 border-orange-200',
    badgeText: 'text-orange-700',
    // btnClass: 'bg-orange-500 hover:bg-orange-600',
    btnClass: 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg',

    name: 'Pro',
    perks: [
      'Everything in Standard',
      'Advanced budget planner',
      'Goal tracker with milestones',
      'Priority AI responses',
    ],
  },
  free: {
    icon: TrendingUp,
    iconBg: 'bg-slate-50',
    iconColor: 'text-slate-500',
    badgeBg: 'bg-slate-50 border-slate-200',
    badgeText: 'text-slate-600',
    // btnClass: 'bg-slate-600 hover:bg-slate-700',
    btnClass: 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg',

    name: 'Free',
    perks: ['Basic dashboard access'],
  },
};

// ── Props ──────────────────────────────────────────────────────────────────
interface SubscriptionGuardProps {
  children: React.ReactNode;
  requiredPlan: 'free' | 'basic' | 'standard' | 'pro';
}

// ── Component ──────────────────────────────────────────────────────────────
const SubscriptionGuard: React.FC<SubscriptionGuardProps> = ({
  children,
  requiredPlan,
}) => {
  const navigate = useNavigate();
  const { state } = useAuth();

  // ── While auth is initialising ─────────────────────────────────────────
  // ProtectedRoute renders PageLoader during isLoading so this is a safety net
  if (state.isLoading) return null;

  // ── Tier comparison ────────────────────────────────────────────────────
  // state.plan is set by AuthContext from /user/features on login & session restore
  // Default to 0 (free) if plan is somehow undefined
  const userLevel     = TIER_LEVEL[state.plan]    ?? 0;
  const requiredLevel = TIER_LEVEL[requiredPlan]  ?? 0;

  // ✅ Access granted
  if (userLevel >= requiredLevel) {
    return <>{children}</>;
  }

  // 🔒 Access denied — render upgrade gate
  const cfg             = TIER_CONFIG[requiredPlan] ?? TIER_CONFIG.basic;
  const Icon            = cfg.icon;
  const currentPlanName = TIER_CONFIG[state.plan]?.name ?? 'Free';

  return (
    <div className="flex items-center justify-center min-h-[60vh] px-4 py-12">
      <div className="max-w-sm w-full bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">

        {/* Top accent bar */}
        <div className={`h-1.5 w-full ${cfg.btnClass.replace('hover:', '')} opacity-80`} />

        <div className="p-8 text-center">
          {/* Lock icon */}
          <div className="mb-4">
            <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto">
              <Lock className="w-7 h-7 text-slate-400" />
            </div>
          </div>

          {/* Required plan badge */}
          <div
            className={`
              inline-flex items-center gap-1.5 text-xs font-semibold
              px-3 py-1 rounded-full border mb-4
              ${cfg.badgeBg} ${cfg.badgeText}
            `}
          >
            <Crown className="w-3 h-3" />
            {cfg.name} Plan Required
          </div>

          {/* Heading */}
          <h2 className="text-xl font-bold text-slate-900 mb-2">
            Upgrade to unlock this
          </h2>
          <p className="text-slate-500 text-sm mb-6 leading-relaxed">
            You're on the{' '}
            <span className="font-semibold text-slate-700">{currentPlanName}</span>{' '}
            plan. This feature requires{' '}
            <span className="font-semibold text-slate-700">{cfg.name}</span> or
            higher.
          </p>

          {/* Perks list */}
          <div className={`rounded-xl p-4 mb-6 text-left ${cfg.iconBg}`}>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
              {cfg.name} plan includes
            </p>
            <ul className="space-y-2">
              {cfg.perks.map((perk, i) => (
                <li key={i} className="flex items-center gap-2.5">
                  <CheckCircle2 className={`w-4 h-4 flex-shrink-0 ${cfg.iconColor}`} />
                  <span className="text-sm text-slate-700">{perk}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTAs */}
          <div className="space-y-2.5">
            <button
              onClick={() => navigate('/pricing')}
              className={`
                w-full py-3 text-white rounded-xl font-semibold text-sm
                transition-all duration-150
                flex items-center justify-center gap-2
                ${cfg.btnClass}
              `}
            >
              <Crown className="w-4 h-4" />
              View Plans & Upgrade
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => navigate(-1)}
              className="w-full py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-xl font-semibold text-sm border border-slate-200 transition-all"
            >
              Go Back
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SubscriptionGuard;