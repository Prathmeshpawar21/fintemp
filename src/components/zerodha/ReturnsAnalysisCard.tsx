/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/components/zerodha/ReturnsAnalysisCard.tsx
import React from 'react';
import { ReturnsAnalysis } from '../../api/zerodhaApi';
import { TrendingUp, Calendar, DollarSign } from 'lucide-react';

interface Props {
  returns: ReturnsAnalysis;
}

const ReturnsAnalysisCard: React.FC<Props> = ({ returns }) => {
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatPercentage = (value: number): string => {
    return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
  };

  const getReturnColor = (value: number): string => {
    return value >= 0 ? 'text-green-600' : 'text-red-600';
  };

  const getReturnBgColor = (value: number): string => {
    return value >= 0 ? 'bg-green-50' : 'bg-red-50';
  };

  const periods = [
    { label: '1 Month', value: returns.period_returns.one_month },
    { label: '3 Months', value: returns.period_returns.three_months },
    { label: '6 Months', value: returns.period_returns.six_months },
    { label: '1 Year', value: returns.period_returns.one_year },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Returns Analysis</h3>
        <TrendingUp className="w-6 h-6 text-blue-600" />
      </div>

      {/* Absolute Return */}
      <div className="mb-6 p-6 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl text-white">
        <div className="flex items-center justify-between mb-3">
          <span className="text-blue-100 text-sm">Total Returns</span>
          <DollarSign className="w-5 h-5 text-blue-200" />
        </div>
        <p className="text-3xl font-bold mb-1">{formatCurrency(returns.absolute_return)}</p>
        <p className="text-lg font-medium text-blue-200">
          {formatPercentage(returns.absolute_return_percentage)}
        </p>
      </div>

      {/* Investment Summary */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600 mb-1">Invested</p>
          <p className="text-xl font-bold text-gray-900">{formatCurrency(returns.total_invested)}</p>
        </div>
        <div className="p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600 mb-1">Current Value</p>
          <p className="text-xl font-bold text-gray-900">{formatCurrency(returns.current_value)}</p>
        </div>
      </div>

      {/* CAGR */}
      <div className="mb-6 p-4 bg-purple-50 rounded-lg border border-purple-200">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-purple-600" />
            <span className="text-sm font-medium text-purple-900">CAGR (Annualized)</span>
          </div>
          <p className={`text-2xl font-bold ${getReturnColor(returns.cagr)}`}>
            {formatPercentage(returns.cagr)}
          </p>
        </div>
        <p className="text-xs text-purple-700">
          Compound Annual Growth Rate - measures long-term performance
        </p>
      </div>

      {/* Period Returns */}
      <div>
        <h4 className="text-sm font-semibold text-gray-900 mb-3">Period-wise Returns</h4>
        <div className="space-y-3">
          {periods.map((period, index) => (
            <div key={index} className={`p-3 rounded-lg ${getReturnBgColor(period.value)}`}>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">{period.label}</span>
                <span className={`text-lg font-bold ${getReturnColor(period.value)}`}>
                  {formatPercentage(period.value)}
                </span>
              </div>
              {/* Progress Bar */}
              <div className="mt-2 h-2 bg-white bg-opacity-50 rounded-full overflow-hidden">
                <div
                  className={`h-full ${period.value >= 0 ? 'bg-green-600' : 'bg-red-600'}`}
                  style={{ width: `${Math.min(Math.abs(period.value), 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Info */}
      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
        <p className="text-xs text-blue-800">
          <strong>CAGR</strong> is the best metric for long-term performance. 
          Above 12% is considered good for equity investments.
        </p>
      </div>
    </div>
  );
};

export default ReturnsAnalysisCard;
