/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/components/agents/TaxOptimizationCard.tsx
import { useState } from 'react';
import { Receipt, Calculator, Loader2, ArrowRight, BadgeIndianRupee } from 'lucide-react';
import { useTaxAgent } from '../../hooks/useAgenticAPI';
import toast from 'react-hot-toast';

interface TaxOptimizationCardProps {
  onAnalysisComplete?: (data: any) => void;
}

const TaxOptimizationCard: React.FC<TaxOptimizationCardProps> = ({ onAnalysisComplete }) => {
  const [regime, setRegime] = useState<'old' | 'new' | undefined>(undefined);
  const [analysisData, setAnalysisData] = useState<any>(null);
  const { calculateTax, loading } = useTaxAgent();

  const handleCalculate = async () => {
    const response = await calculateTax({
      financial_year: '2024-25',
      regime,
    });

    if (response) {
      setAnalysisData(response);
      onAnalysisComplete?.(response);
      toast.success('✅ Tax calculation complete!');
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-xl border border-white/60 p-5 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 flex flex-col group h-full">
      {/* Header */}
      <div className="flex items-start gap-3 mb-4">
        <div className="p-2 bg-gradient-to-br from-green-100 to-green-50 rounded-lg shadow-sm group-hover:scale-110 transition-transform">
          <Receipt className="w-5 h-5 text-green-600" />
        </div>
        <div className="flex-1">
          <h3 className="text-base font-bold text-slate-900">Tax Optimization</h3>
          <p className="text-xs text-slate-600 mt-0.5">FY 2024-25 planning</p>
        </div>
      </div>

      {/* Content - Grows to push button down */}
      <div className="flex-1 flex flex-col">
        {/* Regime Selection */}
        <div className="mb-4">
          <label className="block text-xs font-semibold text-slate-700 mb-2">Tax Regime</label>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => setRegime('old')}
              className={`px-2.5 py-2 text-xs font-bold rounded-lg transition-all ${
                regime === 'old'
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Old
            </button>
            <button
              onClick={() => setRegime('new')}
              className={`px-2.5 py-2 text-xs font-bold rounded-lg transition-all ${
                regime === 'new'
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              New
            </button>
            <button
              onClick={() => setRegime(undefined)}
              className={`px-2.5 py-2 text-xs font-bold rounded-lg transition-all ${
                regime === undefined
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Auto
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="space-y-3 mb-4">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-3 border border-green-200">
            <div className="flex items-center justify-between mb-1">
              <p className="text-xs text-slate-600 font-semibold">Est. Tax Liability</p>
              <BadgeIndianRupee className="w-4 h-4 text-green-600" />
            </div>
            <p className="text-xl font-bold text-slate-900">₹1,85,430</p>
            <p className="text-xs text-slate-600 font-medium mt-1">New regime optimal</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-3 border border-blue-200">
              <p className="text-xs text-slate-600 font-semibold mb-1">80C Used</p>
              <p className="text-lg font-bold text-slate-900">₹1.2L</p>
              <p className="text-xs text-slate-500 font-medium mt-1">of ₹1.5L</p>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-lg p-3 border border-orange-200">
              <p className="text-xs text-slate-600 font-semibold mb-1">Savings</p>
              <p className="text-lg font-bold text-green-600">₹42K</p>
              <p className="text-xs text-slate-500 font-medium mt-1">Potential</p>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ Button pushed to bottom with mt-auto */}
      <button
        onClick={handleCalculate}
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-semibold text-sm mt-auto"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Calculating...</span>
          </>
        ) : (
          <>
            <Calculator className="w-4 h-4" />
            <span>Calculate</span>
          </>
        )}
      </button>

      {/* Results */}
      {analysisData && (
        <div className="mt-4 pt-4 border-t border-slate-200">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4 mb-3 border border-green-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                <Calculator className="w-3.5 h-3.5 text-green-600" />
                AI Recommendations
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

export default TaxOptimizationCard;
