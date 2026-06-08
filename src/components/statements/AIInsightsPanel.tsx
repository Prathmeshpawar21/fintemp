/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

import React, { useState } from 'react';
import { Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { StatementInsights } from '../../types/statement.types';

interface Props { insights: StatementInsights }

const renderMarkdown = (text: string): React.ReactNode[] =>
  text.split('\n').map((line, i) => {
    if (line.startsWith('### ')) {
      return (
        <h3 key={i} className="text-sm font-bold text-slate-900 mt-5 mb-2 first:mt-0 border-b border-slate-200 pb-1">
          {line.replace('### ', '')}
        </h3>
      );
    }
    if (line.startsWith('## ')) {
      return (
        <h2 key={i} className="text-base font-bold text-slate-900 mt-5 mb-2 first:mt-0">
          {line.replace('## ', '')}
        </h2>
      );
    }
    if (line.match(/^-\s/)) {
      const content = line.replace(/^-\s/, '');
      const parts = content.split(/(\*\*[^*]+\*\*)/g);
      return (
        <div key={i} className="flex gap-2.5 my-1.5 ml-1">
          <span className="text-purple-400 mt-0.5 flex-shrink-0 text-base leading-5">•</span>
          <p className="text-sm text-slate-700 leading-relaxed">
            {parts.map((p, j) =>
              p.startsWith('**') && p.endsWith('**')
                ? <strong key={j} className="font-semibold text-slate-900">{p.slice(2, -2)}</strong>
                : p
            )}
          </p>
        </div>
      );
    }
    if (line.includes('**')) {
      const parts = line.split(/(\*\*[^*]+\*\*)/g);
      return (
        <p key={i} className="text-sm text-slate-700 leading-relaxed my-1">
          {parts.map((p, j) =>
            p.startsWith('**') && p.endsWith('**')
              ? <strong key={j} className="font-semibold text-slate-900">{p.slice(2, -2)}</strong>
              : p
          )}
        </p>
      );
    }
    if (!line.trim()) return <div key={i} className="h-2" />;
    return <p key={i} className="text-sm text-slate-600 leading-relaxed my-1">{line}</p>;
  });

const AIInsightsPanel: React.FC<Props> = ({ insights }) => {
  const [expanded, setExpanded] = useState(true);
  if (!insights?.insights) return null;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-6 hover:bg-slate-50 rounded-2xl transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div className="text-left">
            <h2 className="text-lg font-bold text-slate-900">AI Financial Insights</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Analysed in {insights.processing_time_sec?.toFixed(1)}s
            </p>
          </div>
        </div>
        {expanded
          ? <ChevronUp className="h-5 w-5 text-slate-400" />
          : <ChevronDown className="h-5 w-5 text-slate-400" />}
      </button>

      {expanded && (
        <div className="px-6 pb-6 border-t border-slate-100">
          <div className="mt-4 bg-gradient-to-br from-slate-50 to-purple-50/20 rounded-xl p-5 max-h-[640px] overflow-y-auto">
            {renderMarkdown(insights.insights)}
          </div>
        </div>
      )}
    </div>
  );
};

export default AIInsightsPanel;
