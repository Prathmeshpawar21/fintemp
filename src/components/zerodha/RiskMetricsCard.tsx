/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/components/zerodha/RiskMetricsCard.tsx
import React from 'react';
import { RiskMetrics } from '../../api/zerodhaApi';
import { AlertTriangle, TrendingUp, Shield, Activity } from 'lucide-react';

interface Props {
  metrics: RiskMetrics;
}

const RiskMetricsCard: React.FC<Props> = ({ metrics }) => {
  const getRiskLevelColor = (volatility: number): string => {
    if (volatility < 15) return 'text-green-600 bg-green-50';
    if (volatility < 25) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getRiskLevelText = (volatility: number): string => {
    if (volatility < 15) return 'Low Risk';
    if (volatility < 25) return 'Moderate Risk';
    return 'High Risk';
  };

  const getSharpRatioColor = (sharpe: number): string => {
    if (sharpe > 1.5) return 'text-green-600';
    if (sharpe > 1.0) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getSharpRatioText = (sharpe: number): string => {
    if (sharpe > 1.5) return 'Excellent';
    if (sharpe > 1.0) return 'Good';
    if (sharpe > 0.5) return 'Fair';
    return 'Poor';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Risk Metrics</h3>
        <div className={`px-3 py-1 rounded-full text-sm font-medium ${getRiskLevelColor(metrics.volatility)}`}>
          {getRiskLevelText(metrics.volatility)}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Volatility */}
        <div className="p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Activity className="w-5 h-5 text-blue-600" />
            <span className="text-sm text-gray-600">Volatility</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{metrics.volatility.toFixed(2)}%</p>
          <p className="text-xs text-gray-500 mt-1">Annual standard deviation</p>
        </div>

        {/* Sharpe Ratio */}
        <div className="p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <span className="text-sm text-gray-600">Sharpe Ratio</span>
          </div>
          <div className="flex items-baseline space-x-2">
            <p className="text-2xl font-bold text-gray-900">{metrics.sharpe_ratio.toFixed(2)}</p>
            <span className={`text-sm font-medium ${getSharpRatioColor(metrics.sharpe_ratio)}`}>
              {getSharpRatioText(metrics.sharpe_ratio)}
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">Risk-adjusted return</p>
        </div>

        {/* Beta */}
        <div className="p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Shield className="w-5 h-5 text-purple-600" />
            <span className="text-sm text-gray-600">Beta</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{metrics.beta.toFixed(2)}</p>
          <p className="text-xs text-gray-500 mt-1">
            {metrics.beta > 1 ? 'More volatile than market' : 'Less volatile than market'}
          </p>
        </div>

        {/* Max Drawdown */}
        <div className="p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <AlertTriangle className="w-5 h-5 text-orange-600" />
            <span className="text-sm text-gray-600">Max Drawdown</span>
          </div>
          <p className="text-2xl font-bold text-red-600">-{metrics.max_drawdown.toFixed(2)}%</p>
          <p className="text-xs text-gray-500 mt-1">Largest peak-to-trough decline</p>
        </div>

        {/* Value at Risk */}
        <div className="p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <span className="text-sm text-gray-600">VaR (95%)</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{metrics.var_95.toFixed(2)}%</p>
          <p className="text-xs text-gray-500 mt-1">Expected daily loss (5% chance)</p>
        </div>

        {/* Data Points */}
        <div className="p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Activity className="w-5 h-5 text-gray-600" />
            <span className="text-sm text-gray-600">Data Points</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{metrics.data_points}</p>
          <p className="text-xs text-gray-500 mt-1">Days of historical data</p>
        </div>
      </div>

      {/* Risk Explanation */}
      <div className="mt-4 p-4 bg-blue-50 rounded-lg">
        <h4 className="text-sm font-semibold text-blue-900 mb-2">Understanding Your Risk</h4>
        <ul className="text-xs text-blue-800 space-y-1">
          <li>• <strong>Volatility:</strong> Higher values mean more price swings</li>
          <li>• <strong>Sharpe Ratio:</strong> Above 1.0 is good, above 2.0 is excellent</li>
          <li>• <strong>Beta:</strong> 1.0 = moves with market, &gt;1.0 = more volatile</li>
          <li>• <strong>Max Drawdown:</strong> Worst loss you experienced</li>
        </ul>
      </div>
    </div>
  );
};

export default RiskMetricsCard;
