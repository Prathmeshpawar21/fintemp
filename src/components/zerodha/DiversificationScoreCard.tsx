/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/components/zerodha/DiversificationScoreCard.tsx
import React from 'react';
import { DiversificationScore } from '../../api/zerodhaApi';
import { PieChart, CheckCircle, AlertCircle, XCircle } from 'lucide-react';

interface Props {
  score: DiversificationScore;
}

const DiversificationScoreCard: React.FC<Props> = ({ score }) => {
  const getScoreColor = (value: number): string => {
    if (value >= 80) return 'text-green-600 bg-green-50';
    if (value >= 60) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getScoreRing = (value: number): string => {
    if (value >= 80) return 'text-green-600';
    if (value >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getRiskIcon = (risk: string) => {
    if (risk === 'Low') return <CheckCircle className="w-5 h-5 text-green-600" />;
    if (risk === 'Moderate') return <AlertCircle className="w-5 h-5 text-yellow-600" />;
    return <XCircle className="w-5 h-5 text-red-600" />;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Diversification Score</h3>
        <PieChart className="w-6 h-6 text-blue-600" />
      </div>

      {/* Score Visualization */}
      <div className="flex items-center justify-center mb-6">
        <div className="relative">
          <svg className="w-40 h-40">
            <circle
              className="text-gray-200"
              strokeWidth="10"
              stroke="currentColor"
              fill="transparent"
              r="60"
              cx="80"
              cy="80"
            />
            <circle
              className={getScoreRing(score.score)}
              strokeWidth="10"
              strokeDasharray={`${(score.score / 100) * 377} 377`}
              strokeLinecap="round"
              stroke="currentColor"
              fill="transparent"
              r="60"
              cx="80"
              cy="80"
              transform="rotate(-90 80 80)"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-4xl font-bold text-gray-900">{score.score}</p>
            <p className="text-sm text-gray-600">out of 100</p>
          </div>
        </div>
      </div>

      {/* Rating */}
      <div className="text-center mb-6">
        <div className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${getScoreColor(score.score)}`}>
          {score.rating}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <p className="text-2xl font-bold text-gray-900">{score.stocks_count}</p>
          <p className="text-xs text-gray-600">Total Stocks</p>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <p className="text-2xl font-bold text-gray-900">{score.sectors_count}</p>
          <p className="text-xs text-gray-600">Sectors</p>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg col-span-2">
          <p className="text-2xl font-bold text-gray-900">{score.top_holding_percentage.toFixed(1)}%</p>
          <p className="text-xs text-gray-600">Top Holding Weight</p>
        </div>
      </div>

      {/* Concentration Risk */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Concentration Risk</span>
          {getRiskIcon(score.concentration_risk)}
        </div>
        <p className="text-lg font-semibold text-gray-900">{score.concentration_risk}</p>
      </div>

      {/* Recommendations */}
      {score.recommendations && score.recommendations.length > 0 && (
        <div className="mt-6">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Recommendations</h4>
          <ul className="space-y-2">
            {score.recommendations.map((rec, index) => (
              <li key={index} className="flex items-start space-x-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span className="text-sm text-gray-700">{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Info */}
      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
        <p className="text-xs text-blue-800">
          <strong>Good diversification (80+)</strong> reduces risk by spreading investments across multiple stocks and sectors.
        </p>
      </div>
    </div>
  );
};

export default DiversificationScoreCard;
