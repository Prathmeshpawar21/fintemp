/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/components/zerodha/AnalysisTypeSelector.tsx
import React, { useState } from 'react';
import { BarChart3, Shield, PieChart, TrendingUp, Layers } from 'lucide-react';
import LoadingSpinner from '../ui/LoadingSpinner';

interface AnalysisType {
  type: 'complete' | 'risk' | 'diversification' | 'performance' | 'sectors';
  label: string;
  description: string;
  icon: React.ElementType;
  color: string;
}

interface Props {
  onAnalyze: (type: string) => Promise<void>;
}

const AnalysisTypeSelector: React.FC<Props> = ({ onAnalyze }) => {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analysisTypes: AnalysisType[] = [
    {
      type: 'complete',
      label: 'Complete Analysis',
      description: 'Comprehensive overview covering all aspects of your portfolio',
      icon: Layers,
      color: 'blue',
    },
    {
      type: 'risk',
      label: 'Risk Analysis',
      description: 'Volatility, Sharpe ratio, beta, and risk assessment',
      icon: Shield,
      color: 'red',
    },
    {
      type: 'diversification',
      label: 'Diversification',
      description: 'Sector distribution and concentration risk analysis',
      icon: PieChart,
      color: 'green',
    },
    {
      type: 'performance',
      label: 'Performance',
      description: 'Returns analysis and benchmark comparison',
      icon: TrendingUp,
      color: 'purple',
    },
    {
      type: 'sectors',
      label: 'Sector Analysis',
      description: 'Detailed breakdown by sectors with P&L',
      icon: BarChart3,
      color: 'orange',
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; border: string; hover: string }> = {
      blue: { 
        bg: 'bg-blue-50', 
        text: 'text-blue-600', 
        border: 'border-blue-200',
        hover: 'hover:bg-blue-100 hover:border-blue-300'
      },
      red: { 
        bg: 'bg-red-50', 
        text: 'text-red-600', 
        border: 'border-red-200',
        hover: 'hover:bg-red-100 hover:border-red-300'
      },
      green: { 
        bg: 'bg-green-50', 
        text: 'text-green-600', 
        border: 'border-green-200',
        hover: 'hover:bg-green-100 hover:border-green-300'
      },
      purple: { 
        bg: 'bg-purple-50', 
        text: 'text-purple-600', 
        border: 'border-purple-200',
        hover: 'hover:bg-purple-100 hover:border-purple-300'
      },
      orange: { 
        bg: 'bg-orange-50', 
        text: 'text-orange-600', 
        border: 'border-orange-200',
        hover: 'hover:bg-orange-100 hover:border-orange-300'
      },
    };
    return colors[color] || colors.blue;
  };

  const handleAnalyze = async (type: string) => {
    setSelectedType(type);
    setIsAnalyzing(true);
    try {
      await onAnalyze(type);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Structured Analysis
      </h3>
      <p className="text-sm text-gray-600 mb-6">
        Get detailed AI-powered analysis for specific aspects of your portfolio
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {analysisTypes.map((analysis) => {
          const Icon = analysis.icon;
          const colors = getColorClasses(analysis.color);
          const isSelected = selectedType === analysis.type;

          return (
            <button
              key={analysis.type}
              onClick={() => handleAnalyze(analysis.type)}
              disabled={isAnalyzing}
              className={`
                p-4 rounded-lg border-2 text-left transition-all
                ${isSelected && isAnalyzing 
                  ? `${colors.bg} ${colors.border}` 
                  : `border-gray-200 ${colors.hover}`
                }
                disabled:opacity-50 disabled:cursor-not-allowed
              `}
            >
              <div className="flex items-start space-x-3">
                <div className={`p-2 rounded-lg ${colors.bg}`}>
                  <Icon className={`w-5 h-5 ${colors.text}`} />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 mb-1">
                    {analysis.label}
                  </h4>
                  <p className="text-xs text-gray-600">
                    {analysis.description}
                  </p>
                  {isSelected && isAnalyzing && (
                    <div className="mt-2 flex items-center space-x-2">
                      <LoadingSpinner size="sm" />
                      <span className="text-xs text-gray-600">Analyzing...</span>
                    </div>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default AnalysisTypeSelector;
