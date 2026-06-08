/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/pages/Subscription/CancelPage.tsx
// Razorpay-only — full revamp

import React, { useState } from 'react';
import { useNavigate }     from 'react-router-dom';
import {
  XCircle,
  ArrowLeft,
  LayoutDashboard,
  RefreshCcw,
  ShieldCheck,
  Headphones,
  Sparkles,
  TrendingUp,
  Gem,
} from 'lucide-react';

import { useAuth } from '../../contexts/AuthContext';

// ─── What users miss out on ───────────────────────────────────────────────────
const MISSED_FEATURES = [
  { icon: Sparkles,   label: 'AI Financial Advisor',  desc: 'Personalized AI-powered insights' },
  { icon: TrendingUp, label: 'Advanced Analytics',    desc: 'Deep portfolio & spending analysis' },
  { icon: Gem,        label: 'Zerodha Integration',   desc: 'Live stock & holdings tracking'    },
];

// ─── Component ────────────────────────────────────────────────────────────────
const CancelPage: React.FC = () => {
  const navigate        = useNavigate();
  const { state }       = useAuth();
  const [dismissed,     setDismissed] = useState(false);

  const isAuthenticated = state.isAuthenticated;

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-rose-50 flex items-center justify-center px-4 py-10">
      <div className="max-w-md w-full space-y-5">

        {/* Main Card */}
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/60 overflow-hidden">

          {/* Header */}
          <div className="bg-gradient-to-r from-red-500 to-rose-500 p-6 text-center text-white">
            <div className="mx-auto w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-3 shadow-inner">
              <XCircle className="w-9 h-9 text-white drop-shadow" />
            </div>
            <h1 className="text-2xl font-bold">Payment Cancelled</h1>
            <p className="text-white/80 text-sm mt-1">
              No charges were made to your account
            </p>
          </div>

          <div className="p-6 space-y-5">

            {/* Reassurance */}
            <div className="flex items-start gap-3 bg-green-50 border border-green-200 rounded-xl p-3">
              <ShieldCheck className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-green-800">
                <strong>You're safe.</strong> Razorpay confirmed no payment was
                processed. Your account and bank are untouched.
              </p>
            </div>

            {/* What you're missing */}
            {!dismissed && (
              <div className="space-y-3">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  What you're missing out on
                </p>
                <ul className="space-y-2">
                  {MISSED_FEATURES.map(({ icon: Icon, label, desc }) => (
                    <li
                      key={label}
                      className="flex items-center gap-3 bg-slate-50 rounded-xl px-3 py-2.5"
                    >
                      <div className="p-1.5 bg-white rounded-lg shadow-sm">
                        <Icon className="w-4 h-4 text-purple-500" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-800">{label}</p>
                        <p className="text-xs text-slate-500">{desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => setDismissed(true)}
                  className="text-xs text-slate-400 hover:text-slate-600 transition-colors"
                >
                  Dismiss
                </button>
              </div>
            )}

            {/* Common reasons */}
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 space-y-1.5">
              <p className="text-xs font-semibold text-blue-700">
                Why do people cancel?
              </p>
              <ul className="text-xs text-blue-600 space-y-1 list-disc list-inside">
                <li>Changed mind — totally fine, no pressure</li>
                <li>Wrong plan selected — go back and pick another</li>
                <li>Payment issue — try a different card or UPI</li>
                <li>Technical error — contact support below</li>
              </ul>
            </div>

          </div>
        </div>

        {/* CTA Buttons */}
        <div className="space-y-3">
          {/* Primary: retry */}
          <button
            onClick={() => navigate('/pricing')}
            className="w-full py-3.5 rounded-xl font-semibold text-white text-sm bg-gradient-to-r from-blue-600 to-cyan-600 hover:shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <RefreshCcw className="w-4 h-4" />
            Try Again
          </button>

          {/* Secondary: dashboard or home */}
          <button
            onClick={() => navigate(isAuthenticated ? '/dashboard' : '/')}
            className="w-full py-3.5 rounded-xl font-semibold text-sm bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
          >
            <LayoutDashboard className="w-4 h-4 text-slate-500" />
            {isAuthenticated ? 'Back to Dashboard' : 'Back to Home'}
          </button>

          {/* Support */}
          <button
            onClick={() => navigate('/settings')}
            className="w-full py-3 rounded-xl text-xs text-slate-400 hover:text-slate-600 transition-colors flex items-center justify-center gap-1.5"
          >
            <Headphones className="w-3.5 h-3.5" />
            Need help? Contact Support
          </button>
        </div>

        {/* Back link */}
        <button
          onClick={() => navigate(-1)}
          className="w-full flex items-center justify-center gap-1.5 text-xs text-slate-400 hover:text-slate-600 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Go back to previous page
        </button>

      </div>
    </div>
  );
};

export default CancelPage;