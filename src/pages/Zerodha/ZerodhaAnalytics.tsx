/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/pages/Zerodha/ZerodhaAnalytics.tsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useZerodha, useAnalytics, usePortfolio } from '../../hooks/useZerodha';
import SectorChart from '../../components/zerodha/SectorChart';
import PerformanceChart from '../../components/zerodha/PerformanceChart';
import TopMoversCard from '../../components/zerodha/TopMoversCard';
import RiskMetricsCard from '../../components/zerodha/RiskMetricsCard';
import DiversificationScoreCard from '../../components/zerodha/DiversificationScoreCard';
import BenchmarkComparisonCard from '../../components/zerodha/BenchmarkComparisonCard';
import ReturnsAnalysisCard from '../../components/zerodha/ReturnsAnalysisCard';
import { 
  Loader2, 
  ArrowLeft, 
  RefreshCw,
  TrendingUp,
  DollarSign,
  Target,
  PieChart,
  Activity,
  Flame
} from 'lucide-react';

type TabType = 'overview' | 'sectors' | 'performance' | 'movers' | 'risk' | 'returns';

const ZerodhaAnalytics: React.FC = () => {
  const navigate = useNavigate();
  
  // ✅ FIX: Get loading state from hook
  const { isConnected, loading: connectionLoading } = useZerodha();
  
  const {
    sectorAllocation,
    topMovers,
    performanceTrend,
    riskMetrics,
    diversificationScore,
    benchmarkComparison,
    returnsAnalysis,
    loading,
    error,
    fetchCompleteAnalytics,
  } = useAnalytics();
  const { holdings, fetchHoldings } = usePortfolio();
  
  const [refreshing, setRefreshing] = useState(false);
  const [selectedTab, setSelectedTab] = useState<TabType>('overview');

  // ✅ FIX: Wait for loading before redirecting
  useEffect(() => {
    if (!connectionLoading && !isConnected) {
      navigate('/zerodha/connect');
    }
  }, [connectionLoading, isConnected, navigate]);

  // Fetch data on mount
  useEffect(() => {
    if (isConnected) {
      fetchCompleteAnalytics();
      fetchHoldings();
    }
  }, [isConnected]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await Promise.all([fetchCompleteAnalytics(), fetchHoldings()]);
    setRefreshing(false);
  };

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // ✅ FIX: Show loading state
  if (connectionLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <Loader2 className="h-12 w-12 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600 font-medium">Checking connection...</p>
          <p className="text-sm text-gray-500 mt-2">Please wait</p>
        </div>
      </div>
    );
  }

  // ✅ FIX: Don't render if not connected (will redirect)
  if (!isConnected) {
    return null;
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'returns', label: 'Returns', icon: DollarSign },
    { id: 'risk', label: 'Risk', icon: TrendingUp },
    { id: 'sectors', label: 'Sectors', icon: PieChart },
    { id: 'performance', label: 'Performance', icon: Activity },
    { id: 'movers', label: 'Movers', icon: Flame },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3 sm:gap-4">
              <button
                onClick={() => navigate('/zerodha/dashboard')}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Back to dashboard"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">Portfolio Analytics</h1>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">Deep dive into your investment metrics</p>
              </div>
            </div>

            <button
              onClick={handleRefresh}
              disabled={refreshing || loading}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white text-sm font-medium rounded-lg transition-colors disabled:cursor-not-allowed"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">{refreshing ? 'Refreshing...' : 'Refresh'}</span>
            </button>
          </div>

          {/* Tabs */}
          <div className="mt-4 sm:mt-6 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedTab(tab.id as TabType)}
                  className={`flex items-center gap-2 px-3 sm:px-4 py-2 text-sm font-medium rounded-lg border-b-2 transition-all whitespace-nowrap ${
                    selectedTab === tab.id
                      ? 'border-blue-600 text-blue-600 bg-blue-50'
                      : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <div className="flex-1">
                <p className="font-medium text-red-800 text-sm">Failed to load analytics</p>
                <p className="text-xs sm:text-sm text-red-600 mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && !riskMetrics ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <Loader2 className="h-10 w-10 sm:h-12 sm:w-12 text-blue-600 mx-auto mb-4 animate-spin" />
              <p className="text-gray-600 font-medium text-sm sm:text-base">Loading analytics...</p>
            </div>
          </div>
        ) : (
          <>
            {/* Overview Tab */}
            {selectedTab === 'overview' && (
              <div className="space-y-4 sm:space-y-6">
                {/* Summary Stats */}
                {holdings && (
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-md p-4 sm:p-6 text-white">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-blue-100 text-xs sm:text-sm font-medium">Portfolio Value</p>
                        <DollarSign className="w-6 h-6 sm:w-8 sm:h-8 text-blue-200" />
                      </div>
                      <p className="text-xl sm:text-2xl lg:text-3xl font-bold truncate">{formatCurrency(holdings.summary.total_value)}</p>
                    </div>

                    <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-md p-4 sm:p-6 text-white">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-green-100 text-xs sm:text-sm font-medium">Total P&L</p>
                        <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-green-200" />
                      </div>
                      <p className="text-xl sm:text-2xl lg:text-3xl font-bold truncate">{formatCurrency(holdings.summary.total_pnl)}</p>
                      <p className="text-xs sm:text-sm text-green-100 mt-1">
                        {holdings.summary.pnl_percentage >= 0 ? '+' : ''}
                        {holdings.summary.pnl_percentage.toFixed(2)}%
                      </p>
                    </div>

                    <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-md p-4 sm:p-6 text-white">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-purple-100 text-xs sm:text-sm font-medium">Sectors</p>
                        <PieChart className="w-6 h-6 sm:w-8 sm:h-8 text-purple-200" />
                      </div>
                      <p className="text-xl sm:text-2xl lg:text-3xl font-bold">{sectorAllocation.length}</p>
                      <p className="text-xs sm:text-sm text-purple-100 mt-1">Diversified</p>
                    </div>

                    <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg shadow-md p-4 sm:p-6 text-white">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-orange-100 text-xs sm:text-sm font-medium">Holdings</p>
                        <Target className="w-6 h-6 sm:w-8 sm:h-8 text-orange-200" />
                      </div>
                      <p className="text-xl sm:text-2xl lg:text-3xl font-bold">{holdings.summary.holdings_count}</p>
                      <p className="text-xs sm:text-sm text-orange-100 mt-1">Stocks</p>
                    </div>
                  </div>
                )}

                {/* Key Metrics Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                  {returnsAnalysis && <ReturnsAnalysisCard returns={returnsAnalysis} />}
                  {diversificationScore && <DiversificationScoreCard score={diversificationScore} />}
                </div>

                {/* Charts Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                  {sectorAllocation.length > 0 && (
                    <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 hover:shadow-md transition-shadow">
                      <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Sector Allocation</h2>
                      <SectorChart data={sectorAllocation} />
                    </div>
                  )}

                  {performanceTrend.length > 0 && (
                    <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 hover:shadow-md transition-shadow">
                      <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Performance Trend</h2>
                      <PerformanceChart data={performanceTrend} />
                    </div>
                  )}
                </div>

                {/* Top Movers */}
                {topMovers && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                    <TopMoversCard title="Top Gainers" movers={topMovers.gainers} type="gainers" />
                    <TopMoversCard title="Top Losers" movers={topMovers.losers} type="losers" />
                  </div>
                )}
              </div>
            )}

            {/* Returns Tab */}
            {selectedTab === 'returns' && (
              <div className="space-y-4 sm:space-y-6">
                {returnsAnalysis && (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
                    <div className="lg:col-span-2">
                      <ReturnsAnalysisCard returns={returnsAnalysis} />
                    </div>
                    {benchmarkComparison && (
                      <div>
                        <BenchmarkComparisonCard comparison={benchmarkComparison} />
                      </div>
                    )}
                  </div>
                )}

                {performanceTrend.length > 0 && (
                  <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 hover:shadow-md transition-shadow">
                    <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Historical Performance</h2>
                    <PerformanceChart data={performanceTrend} />
                  </div>
                )}
              </div>
            )}

            {/* Risk Tab */}
            {selectedTab === 'risk' && (
              <div className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                  {riskMetrics && <RiskMetricsCard metrics={riskMetrics} />}
                  {diversificationScore && <DiversificationScoreCard score={diversificationScore} />}
                </div>

                {benchmarkComparison && (
                  <BenchmarkComparisonCard comparison={benchmarkComparison} />
                )}
              </div>
            )}

            {/* Sectors Tab */}
            {selectedTab === 'sectors' && (
              <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 hover:shadow-md transition-shadow">
                <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 sm:mb-6">Sector Diversification</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                  <div>
                    <SectorChart data={sectorAllocation} />
                  </div>
                  <div className="space-y-3 sm:space-y-4">
                    <h3 className="font-semibold text-gray-900 text-sm sm:text-base">Sector Insights</h3>
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                      {sectorAllocation.map((sector) => (
                        <div key={sector.sector} className="border-l-4 border-blue-400 pl-3 sm:pl-4 py-2 hover:bg-gray-50 transition-colors rounded-r">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-semibold text-gray-900 text-sm sm:text-base">{sector.sector}</span>
                            <span className="text-xs sm:text-sm font-medium text-gray-600">{sector.percentage.toFixed(1)}%</span>
                          </div>
                          <p className="text-xs sm:text-sm text-gray-600">
                            {sector.count} stocks • {formatCurrency(sector.value)}
                          </p>
                          {sector.pnl !== undefined && (
                            <p className={`text-xs sm:text-sm font-medium ${sector.pnl >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                              P&L: {formatCurrency(sector.pnl)} ({sector.pnl_percentage?.toFixed(2)}%)
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Performance Tab */}
            {selectedTab === 'performance' && performanceTrend.length > 0 && (
              <div className="space-y-4 sm:space-y-6">
                <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 hover:shadow-md transition-shadow">
                  <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 sm:mb-6">30-Day Performance</h2>
                  <PerformanceChart data={performanceTrend} />
                  
                  {/* Performance Metrics */}
                  <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6">
                    <div className="text-center p-4 sm:p-6 bg-blue-50 rounded-lg border border-blue-100">
                      <p className="text-xs sm:text-sm text-gray-600 mb-2 font-medium">Best Day</p>
                      <p className="text-lg sm:text-2xl font-bold text-blue-600 truncate">
                        {formatCurrency(Math.max(...performanceTrend.map(d => d.pnl)))}
                      </p>
                    </div>
                    <div className="text-center p-4 sm:p-6 bg-green-50 rounded-lg border border-green-100">
                      <p className="text-xs sm:text-sm text-gray-600 mb-2 font-medium">Avg Daily Change</p>
                      <p className="text-lg sm:text-2xl font-bold text-green-600 truncate">
                        {formatCurrency(
                          performanceTrend.reduce((sum, d) => sum + d.pnl, 0) / performanceTrend.length
                        )}
                      </p>
                    </div>
                    <div className="text-center p-4 sm:p-6 bg-purple-50 rounded-lg border border-purple-100">
                      <p className="text-xs sm:text-sm text-gray-600 mb-2 font-medium">Volatility</p>
                      <p className="text-lg sm:text-2xl font-bold text-purple-600">
                        {(
                          (Math.max(...performanceTrend.map(d => d.portfolio_value)) -
                          Math.min(...performanceTrend.map(d => d.portfolio_value))) /
                          Math.min(...performanceTrend.map(d => d.portfolio_value)) * 100
                        ).toFixed(2)}%
                      </p>
                    </div>
                  </div>
                </div>

                {benchmarkComparison && (
                  <BenchmarkComparisonCard comparison={benchmarkComparison} />
                )}
              </div>
            )}

            {/* Movers Tab */}
            {selectedTab === 'movers' && topMovers && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                <TopMoversCard title="Top Gainers" movers={topMovers.gainers} type="gainers" />
                <TopMoversCard title="Top Losers" movers={topMovers.losers} type="losers" />
              </div>
            )}
          </>
        )}

        {/* Empty State */}
        {!loading && !riskMetrics && !error && (
          <div className="flex flex-col items-center justify-center py-16 sm:py-20 text-gray-500">
            <Activity className="w-12 h-12 sm:w-16 sm:h-16 mb-4 text-gray-400" />
            <p className="text-base sm:text-lg font-medium mb-2">No analytics data available</p>
            <p className="text-xs sm:text-sm text-gray-400">Please refresh to load analytics</p>
            <button
              onClick={handleRefresh}
              className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg transition-colors"
            >
              Refresh Now
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ZerodhaAnalytics;
