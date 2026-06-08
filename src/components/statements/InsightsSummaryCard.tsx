/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

import React from 'react';
import { FileText, Clock, CheckCircle, Calendar, TrendingDown, TrendingUp, Wallet } from 'lucide-react';
import { StatementInsights } from '../../types/statement.types';

interface Props { insights: StatementInsights }

// Extract ₹ amounts from markdown text by label
const parseAmount = (text: string, label: string): string => {
  const pattern = new RegExp(
    `\\*?\\*?${label}[:\\*\\s]*\\*?\\*?[₹\\s]*([\\d,]+(?:\\.\\d{1,2})?)`,
    'i'
  );
  const match = text.match(pattern);
  return match ? `₹${match[1]}` : '—';
};

const parsePeriod = (text: string): string | null => {
  const m = text.match(/(\d{2}\/\d{2}\/\d{4})\s*to\s*(\d{2}\/\d{2}\/\d{4})/i);
  return m ? `${m[1]} – ${m[2]}` : null;
};

const InsightsSummaryCard: React.FC<Props> = ({ insights }) => {
  if (!insights) return null;

  const period        = parsePeriod(insights.insights);
  const totalCredits  = parseAmount(insights.insights, 'Total Credits');
  const totalDebits   = parseAmount(insights.insights, 'Total Debits');
  const closingBal    = parseAmount(insights.insights, 'Closing Balance');

  const stats = [
    { label: 'Total Credits',   value: totalCredits, icon: TrendingUp,   bg: 'bg-green-50', iconBg: 'bg-green-100', color: 'text-green-700' },
    { label: 'Total Debits',    value: totalDebits,  icon: TrendingDown, bg: 'bg-red-50',   iconBg: 'bg-red-100',   color: 'text-red-700'   },
    { label: 'Closing Balance', value: closingBal,   icon: Wallet,       bg: 'bg-blue-50',  iconBg: 'bg-blue-100',  color: 'text-blue-700'  },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-purple-100 rounded-xl">
            <FileText className="h-5 w-5 text-purple-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">{insights.filename}</h2>
            {period && (
              <div className="flex items-center gap-1.5 mt-0.5">
                <Calendar className="h-3.5 w-3.5 text-slate-400" />
                <span className="text-xs text-slate-500">{period}</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          
          {/* <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Clock className="h-3.5 w-3.5" />
            {insights.processing_time_sec?.toFixed(1)}s
          </div> */}

          <span className="flex items-center gap-1 text-xs font-semibold text-green-700 bg-green-100 px-2.5 py-1 rounded-full">
            <CheckCircle className="h-3.5 w-3.5" />
            Analyzed
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map(({ label, value, icon: Icon, bg, iconBg, color }) => (
          <div key={label} className={`${bg} rounded-xl p-4 flex items-center gap-3`}>
            <div className={`${iconBg} p-2 rounded-lg`}>
              <Icon className={`h-5 w-5 ${color}`} />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 mb-0.5">{label}</p>
              <p className={`text-lg font-bold ${color}`}>{value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InsightsSummaryCard;
