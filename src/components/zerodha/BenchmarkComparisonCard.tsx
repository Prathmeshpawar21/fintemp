/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/components/zerodha/BenchmarkComparisonCard.tsx
import React from 'react';
import { BenchmarkComparison } from '../../api/zerodhaApi';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell } from 'recharts';

interface Props {
  comparison: BenchmarkComparison;
}

const BenchmarkComparisonCard: React.FC<Props> = ({ comparison }) => {
  const formatPercentage = (value: number): string => {
    return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
  };

  const getPerformanceColor = (value: number): string => {
    return value >= 0 ? '#10B981' : '#EF4444';
  };

  const chartData = [
    {
      name: 'Portfolio',
      return: comparison.portfolio_return,
      color: '#3B82F6',
    },
    {
      name: 'NIFTY 50',
      return: comparison.nifty50_return,
      color: '#8B5CF6',
    },
    {
      name: 'SENSEX',
      return: comparison.sensex_return,
      color: '#EC4899',
    },
  ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
          <p className="font-semibold text-gray-900">{payload[0].payload.name}</p>
          <p className={`text-sm font-medium ${payload[0].value >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatPercentage(payload[0].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Benchmark Comparison</h3>
          <p className="text-sm text-gray-600">{comparison.period_days}-day returns</p>
        </div>
        {comparison.is_outperforming ? (
          <div className="flex items-center space-x-1 text-green-600 bg-green-50 px-3 py-1 rounded-full">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">Outperforming</span>
          </div>
        ) : (
          <div className="flex items-center space-x-1 text-red-600 bg-red-50 px-3 py-1 rounded-full">
            <TrendingDown className="w-4 h-4" />
            <span className="text-sm font-medium">Underperforming</span>
          </div>
        )}
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis dataKey="name" stroke="#6B7280" style={{ fontSize: '12px' }} />
          <YAxis
            tickFormatter={(value) => `${value}%`}
            stroke="#6B7280"
            style={{ fontSize: '12px' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="return" radius={[8, 8, 0, 0]}>
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Comparison Stats */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Portfolio */}
        <div className="p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-600 font-medium mb-1">Your Portfolio</p>
          <p className={`text-2xl font-bold ${comparison.portfolio_return >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatPercentage(comparison.portfolio_return)}
          </p>
        </div>

        {/* NIFTY 50 */}
        <div className="p-4 bg-purple-50 rounded-lg">
          <p className="text-sm text-purple-600 font-medium mb-1">NIFTY 50</p>
          <p className={`text-2xl font-bold ${comparison.nifty50_return >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatPercentage(comparison.nifty50_return)}
          </p>
          <p className="text-xs text-gray-600 mt-1">
            vs You: {formatPercentage(comparison.outperformance_nifty)}
          </p>
        </div>

        {/* SENSEX */}
        <div className="p-4 bg-pink-50 rounded-lg">
          <p className="text-sm text-pink-600 font-medium mb-1">SENSEX</p>
          <p className={`text-2xl font-bold ${comparison.sensex_return >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatPercentage(comparison.sensex_return)}
          </p>
          <p className="text-xs text-gray-600 mt-1">
            vs You: {formatPercentage(comparison.outperformance_sensex)}
          </p>
        </div>
      </div>

      {/* Summary */}
      <div className="mt-4 p-4 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-700">
          {comparison.is_outperforming ? (
            <>
              <strong className="text-green-600">Great job!</strong> Your portfolio is outperforming 
              the market by <strong>{formatPercentage(comparison.outperformance_nifty)}</strong> vs NIFTY 50.
            </>
          ) : (
            <>
              Your portfolio is underperforming the market by{' '}
              <strong className="text-red-600">{formatPercentage(Math.abs(comparison.outperformance_nifty))}</strong> vs NIFTY 50.
            </>
          )}
        </p>
      </div>
    </div>
  );
};

export default BenchmarkComparisonCard;
