/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/components/zerodha/PortfolioSummaryCard.tsx
import React from 'react';
import { PortfolioSummary } from '../../types/zerodha.types';
import { TrendingUp, TrendingDown, Wallet, Target } from 'lucide-react';

interface Props {
  summary: PortfolioSummary;
}

const PortfolioSummaryCard: React.FC<Props> = ({ summary }) => {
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

  const getPnLColor = (value: number): string => {
    return value >= 0 ? 'text-green-600' : 'text-red-600';
  };

  const getPnLBgColor = (value: number): string => {
    return value >= 0 ? 'bg-green-50' : 'bg-red-50';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Total Value */}
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
        <div className="flex items-center justify-between mb-3">
          <span className="text-blue-100 text-sm font-medium">Total Value</span>
          <Wallet className="w-6 h-6 text-blue-200" />
        </div>
        <p className="text-3xl font-bold mb-1">{formatCurrency(summary.total_value)}</p>
        <p className="text-sm text-blue-100">
          Invested: {formatCurrency(summary.total_investment)}
        </p>
      </div>

      {/* Total P&L */}
      <div className={`rounded-xl shadow-lg p-6 text-white ${
        summary.total_pnl >= 0 
          ? 'bg-gradient-to-br from-green-500 to-green-600' 
          : 'bg-gradient-to-br from-red-500 to-red-600'
      }`}>
        <div className="flex items-center justify-between mb-3">
          <span className={`text-sm font-medium ${
            summary.total_pnl >= 0 ? 'text-green-100' : 'text-red-100'
          }`}>
            Total P&L
          </span>
          {summary.total_pnl >= 0 ? (
            <TrendingUp className={`w-6 h-6 ${
              summary.total_pnl >= 0 ? 'text-green-200' : 'text-red-200'
            }`} />
          ) : (
            <TrendingDown className="w-6 h-6 text-red-200" />
          )}
        </div>
        <p className="text-3xl font-bold mb-1">
          {formatCurrency(summary.total_pnl)}
        </p>
        <p className={`text-sm ${
          summary.total_pnl >= 0 ? 'text-green-100' : 'text-red-100'
        }`}>
          {formatPercentage(summary.pnl_percentage)}
        </p>
      </div>

      {/* Day Change */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <span className="text-gray-600 text-sm font-medium">Day Change</span>
          <Target className="w-6 h-6 text-purple-600" />
        </div>
        <p className={`text-3xl font-bold mb-1 ${getPnLColor(summary.day_change)}`}>
          {formatCurrency(summary.day_change)}
        </p>
        <p className={`text-sm font-medium ${getPnLColor(summary.day_change)}`}>
          {formatPercentage(summary.day_change_percentage)}
        </p>
      </div>

      {/* Holdings Count */}
      <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
        <div className="flex items-center justify-between mb-3">
          <span className="text-purple-100 text-sm font-medium">Holdings</span>
          <svg className="w-6 h-6 text-purple-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <p className="text-3xl font-bold mb-1">{summary.holdings_count}</p>
        <p className="text-sm text-purple-100">
          {summary.positions_count ? `${summary.positions_count} positions` : 'Stocks'}
        </p>
      </div>
    </div>
  );
};

export default PortfolioSummaryCard;
