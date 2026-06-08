/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/components/zerodha/TopMoversCard.tsx
import React from 'react';
import { TopMover } from '../../api/zerodhaApi';

interface Props {
  title: string;
  movers: TopMover[];
  type: 'gainers' | 'losers';
}

const TopMoversCard: React.FC<Props> = ({ title, movers, type }) => {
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

  const isGainer = type === 'gainers';

  if (!movers || movers.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">{title}</h2>
        <div className="flex items-center justify-center h-48 text-gray-500">
          <div className="text-center">
            <svg className="w-10 h-10 mx-auto mb-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            <p className="text-sm">No data available</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        <div className={`p-2 rounded-lg ${isGainer ? 'bg-green-100' : 'bg-red-100'}`}>
          <svg
            className={`w-5 h-5 ${isGainer ? 'text-green-600' : 'text-red-600'}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isGainer ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
            )}
          </svg>
        </div>
      </div>

      <div className="space-y-3">
        {movers.map((mover, index) => (
          <div
            key={mover.tradingsymbol}
            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                isGainer ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              }`}>
                {index + 1}
              </div>
              <div>
                <p className="font-semibold text-gray-900">{mover.tradingsymbol}</p>
                <p className="text-xs text-gray-600">{formatCurrency(mover.current_value)}</p>
              </div>
            </div>

            <div className="text-right">
              <p className={`font-semibold ${isGainer ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(Math.abs(mover.pnl))}
              </p>
              <p className={`text-sm ${isGainer ? 'text-green-500' : 'text-red-500'}`}>
                {formatPercentage(mover.pnl_percentage)}
              </p>
            </div>
          </div>
        ))}
      </div>

      {movers.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <p className="text-sm">No {type} found</p>
        </div>
      )}
    </div>
  );
};

export default TopMoversCard;
