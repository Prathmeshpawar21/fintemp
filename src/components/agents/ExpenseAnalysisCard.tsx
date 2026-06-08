/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/components/agents/ExpenseAnalysisCard.tsx
import { useState } from 'react';
import { TrendingDown, TrendingUp, PieChart, Loader2, ArrowRight } from 'lucide-react';
import { useExpenseAgent } from '../../hooks/useAgenticAPI';
import toast from 'react-hot-toast';

interface ExpenseAnalysisCardProps {
  onAnalysisComplete?: (data: any) => void;
}

const ExpenseAnalysisCard: React.FC<ExpenseAnalysisCardProps> = ({ onAnalysisComplete }) => {
  const [period, setPeriod] = useState<'current_month' | 'last_month' | 'last_3_months'>(
    'current_month'
  );
  const [analysisData, setAnalysisData] = useState<any>(null);
  const { analyzeExpenses, loading } = useExpenseAgent();

  const handleAnalyze = async () => {
    const response = await analyzeExpenses({
      period,
      include_recommendations: true,
    });

    if (response) {
      setAnalysisData(response);
      onAnalysisComplete?.(response);
      toast.success('✅ Expense analysis complete!');
    }
  };

  const periodLabels = {
    current_month: 'Current',
    last_month: 'Last',
    last_3_months: '3 Months',
  };

  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-xl border border-white/60 p-5 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 flex flex-col group h-full">
      {/* Header */}
      <div className="flex items-start gap-3 mb-4">
        <div className="p-2 bg-gradient-to-br from-orange-100 to-orange-50 rounded-lg shadow-sm group-hover:scale-110 transition-transform">
          <TrendingDown className="w-5 h-5 text-orange-600" />
        </div>
        <div className="flex-1">
          <h3 className="text-base font-bold text-slate-900">Expense Analysis</h3>
          <p className="text-xs text-slate-600 mt-0.5">AI spending insights</p>
        </div>
      </div>

      {/* Content - Grows to push button down */}
      <div className="flex-1 flex flex-col">
        {/* Period Selection */}
        <div className="mb-4">
          <label className="block text-xs font-semibold text-slate-700 mb-2">Period</label>
          <div className="grid grid-cols-3 gap-2">
            {(Object.keys(periodLabels) as Array<keyof typeof periodLabels>).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-2.5 py-2 text-xs font-bold rounded-lg transition-all ${
                  period === p
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {periodLabels[p]}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-3 border border-blue-200">
            <p className="text-xs text-slate-600 font-semibold mb-1">Avg. Monthly</p>
            <p className="text-lg font-bold text-slate-900">₹45,230</p>
            <p className="text-xs text-green-600 font-semibold flex items-center gap-1 mt-1">
              <TrendingDown className="w-3 h-3" />
              12% less
            </p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-3 border border-green-200">
            <p className="text-xs text-slate-600 font-semibold mb-1">Savings</p>
            <p className="text-lg font-bold text-slate-900">28%</p>
            <p className="text-xs text-green-600 font-semibold flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3" />
              On track
            </p>
          </div>
        </div>
      </div>

      {/* ✅ Button pushed to bottom with mt-auto */}
      <button
        onClick={handleAnalyze}
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-semibold text-sm mt-auto"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Analyzing...</span>
          </>
        ) : (
          <>
            <PieChart className="w-4 h-4" />
            <span>Analyze</span>
          </>
        )}
      </button>

      {/* Results */}
      {analysisData && (
        <div className="mt-4 pt-4 border-t border-slate-200">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4 mb-3 border border-blue-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                <PieChart className="w-3.5 h-3.5 text-blue-600" />
                AI Analysis
              </span>
              <span className="text-xs text-slate-500 bg-white/80 px-2 py-0.5 rounded font-semibold">
                {analysisData.tokens_used} tokens
              </span>
            </div>
            <p className="text-sm text-slate-700 line-clamp-3 leading-relaxed">{analysisData.response}</p>
          </div>
          <button
            onClick={() => window.location.href = '/advisor'}
            className="flex items-center justify-center gap-1.5 text-sm text-blue-600 hover:text-blue-700 font-semibold group/btn w-full"
          >
            <span>View Details</span>
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      )}
    </div>
  );
};

export default ExpenseAnalysisCard;
