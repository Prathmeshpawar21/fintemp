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
import { BarChart3, AlertTriangle, Lightbulb } from 'lucide-react';
import { StatementInsights } from '../../types/statement.types';

interface Props { insights: StatementInsights }

const extractSection = (text: string, heading: string): string[] => {
  const lines = text.split('\n');
  const startIdx = lines.findIndex((l) => l.toLowerCase().includes(heading.toLowerCase()));
  if (startIdx === -1) return [];

  const items: string[] = [];
  for (let i = startIdx + 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith('###')) break;
    if (line.startsWith('-')) {
      const clean = line.replace(/^-\s*/, '').replace(/\*\*/g, '').trim();
      if (clean) items.push(clean);
    }
  }
  return items.slice(0, 5);
};

const SpendingChart: React.FC<Props> = ({ insights }) => {
  if (!insights?.insights) return null;

  const alerts         = extractSection(insights.insights, 'Notable Transactions');
  const recommendations = extractSection(insights.insights, 'Recommendations');

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2.5 bg-blue-100 rounded-xl">
          <BarChart3 className="h-5 w-5 text-blue-600" />
        </div>
        <h2 className="text-lg font-bold text-slate-900">Key Findings</h2>
      </div>

      {alerts.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="h-4 w-4 text-amber-500" />
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Notable Transactions
            </p>
          </div>
          <ul className="space-y-2">
            {alerts.map((item, i) => (
              <li key={i} className="flex gap-2.5 bg-amber-50 rounded-lg px-3 py-2.5">
                <span className="flex-shrink-0 text-amber-500 font-bold text-sm">{i + 1}.</span>
                <span className="text-sm text-slate-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {recommendations.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="h-4 w-4 text-green-500" />
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Recommendations
            </p>
          </div>
          <ul className="space-y-2">
            {recommendations.map((item, i) => (
              <li key={i} className="flex gap-2.5 bg-green-50 rounded-lg px-3 py-2.5">
                <span className="flex-shrink-0 text-green-500 font-bold">✓</span>
                <span className="text-sm text-slate-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default SpendingChart;
