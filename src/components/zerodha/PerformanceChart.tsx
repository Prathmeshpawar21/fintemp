/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/components/zerodha/PerformanceChart.tsx
import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { PerformanceTrend } from '../../api/zerodhaApi';

interface Props {
  data: PerformanceTrend[];
}

const PerformanceChart: React.FC<Props> = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        <div className="text-center">
          <svg className="w-12 h-12 mx-auto mb-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
          <p>No performance data available</p>
        </div>
      </div>
    );
  }

  const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatDate = (dateStr: string): string => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
          <p className="font-semibold text-gray-900 mb-2">{formatDate(label)}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="text-sm">
              <p className="text-gray-600">
                Portfolio Value: <span className="font-medium text-blue-600">{formatCurrency(entry.payload.portfolio_value)}</span>
              </p>
              <p className={`${entry.payload.pnl >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                P&L: <span className="font-medium">{formatCurrency(entry.payload.pnl)}</span>
              </p>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  // Calculate min and max for Y-axis
  const values = data.map(d => d.portfolio_value);
  const minValue = Math.min(...values);
  const maxValue = Math.max(...values);
  const padding = (maxValue - minValue) * 0.1;

  return (
    <div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart
          data={data}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis
            dataKey="date"
            tickFormatter={formatDate}
            stroke="#6B7280"
            style={{ fontSize: '12px' }}
          />
          <YAxis
            domain={[minValue - padding, maxValue + padding]}
            tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}K`}
            stroke="#6B7280"
            style={{ fontSize: '12px' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ fontSize: '14px' }}
            formatter={(value) => value === 'portfolio_value' ? 'Portfolio Value' : 'P&L'}
          />
          <Line
            type="monotone"
            dataKey="portfolio_value"
            stroke="#3B82F6"
            strokeWidth={2}
            dot={{ fill: '#3B82F6', strokeWidth: 2, r: 3 }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>

      {/* Summary Stats */}
      <div className="mt-4 grid grid-cols-3 gap-4 text-center">
        <div>
          <p className="text-xs text-gray-600 mb-1">Current</p>
          <p className="text-sm font-semibold text-gray-900">
            {formatCurrency(data[data.length - 1]?.portfolio_value || 0)}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-600 mb-1">Highest</p>
          <p className="text-sm font-semibold text-green-600">
            {formatCurrency(maxValue)}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-600 mb-1">Lowest</p>
          <p className="text-sm font-semibold text-red-600">
            {formatCurrency(minValue)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PerformanceChart;
