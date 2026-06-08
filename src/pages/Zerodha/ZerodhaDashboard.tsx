/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/pages/Zerodha/ZerodhaDashboard.tsx
import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useZerodha, usePortfolio, useAnalytics } from '../../hooks/useZerodha';
import PortfolioSummaryCard from '../../components/zerodha/PortfolioSummaryCard';
import SectorChart from '../../components/zerodha/SectorChart';
import PerformanceChart from '../../components/zerodha/PerformanceChart';
import TopMoversCard from '../../components/zerodha/TopMoversCard';
import ConnectionStatus from '../../components/zerodha/ConnectionStatus';
import { 
  Loader2, 
  RefreshCw, 
  TrendingUp, 
  Shield, 
  PieChart, 
  MessageSquare, 
  BarChart3,
  FileText,
  ArrowRight,
  Wallet,
  DollarSign,
  CreditCard
} from 'lucide-react';

const ZerodhaDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const { connectionStatus, disconnect, isConnected, loading: connectionLoading, checkStatus } = useZerodha();
  const [isInitializing, setIsInitializing] = useState(true);

  const { holdings, fetchHoldings, loading: holdingsLoading } = usePortfolio();
  const {
    sectorAllocation,
    topMovers,
    performanceTrend,
    riskMetrics,
    diversificationScore,
    loading: analyticsLoading,
    fetchCompleteAnalytics,
  } = useAnalytics();

  const [refreshing, setRefreshing] = useState(false);

  // OAuth callback
  useEffect(() => {
    const connected = searchParams.get('connected');
    if (connected === 'true') {
      checkStatus().then(() => setIsInitializing(false));
    } else {
      setIsInitializing(false);
    }
  }, [searchParams, checkStatus]);

  // Redirect if not connected
  useEffect(() => {
    if (!isInitializing && !connectionLoading && !isConnected) {
      navigate('/zerodha/connect');
    }
  }, [isInitializing, connectionLoading, isConnected, navigate]);

  // Fetch data on ready
  useEffect(() => {
    if (isConnected && !isInitializing) {
      fetchHoldings();
      fetchCompleteAnalytics();
    }
  }, [isConnected, isInitializing, fetchHoldings, fetchCompleteAnalytics]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await Promise.all([fetchHoldings(), fetchCompleteAnalytics()]);
    setRefreshing(false);
  };

  const handleDisconnect = async () => {
    if (window.confirm('Are you sure you want to disconnect your Zerodha account?')) {
      const success = await disconnect();
      if (success) {
        navigate('/zerodha/connect');
      }
    }
  };

  const formatCurrency = (amount: number | null | undefined): string => {
    if (amount === null || amount === undefined) return '₹0';
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  if (isInitializing || connectionLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <Loader2 className="h-10 w-10 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-sm font-semibold text-gray-900">Loading your Zerodha portfolio...</p>
          <p className="text-xs text-gray-500 mt-1">This will only take a moment</p>
        </div>
      </div>
    );
  }

  if (!isConnected) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-blue-50 border border-blue-100 mb-2">
              <Shield className="w-4 h-4 text-blue-600" />
              <span className="text-xs font-medium text-blue-700">Zerodha Connected</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Zerodha Portfolio
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              Logged in as <span className="font-semibold text-gray-900">{connectionStatus.user_name || 'User'}</span>
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <ConnectionStatus status={connectionStatus} />

            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="inline-flex items-center justify-center h-10 w-10 rounded-xl border border-gray-200 bg-white text-gray-600 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 transition-all disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
            </button>

            <button
              onClick={handleDisconnect}
              className="inline-flex items-center justify-center px-3 sm:px-4 h-10 rounded-xl border border-red-100 bg-red-50 text-xs sm:text-sm font-semibold text-red-600 hover:bg-red-100 transition-colors"
            >
              Disconnect
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-7 space-y-6 sm:space-y-7">
        {/* Portfolio summary from existing component (already styled) */}
        {holdings && (
          <section>
            <PortfolioSummaryCard summary={holdings.summary} />
          </section>
        )}

        {/* Top metrics strip – redesigned to match dashboard stats */}
        {holdings && (
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Portfolio Value */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg bg-blue-50 flex items-center justify-center">
                    <DollarSign className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-xs font-medium text-gray-600">Portfolio Value</span>
                </div>
              </div>
              <p className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight">
                {formatCurrency(holdings.summary.total_value)}
              </p>
              <p className="text-xs text-gray-500 mt-1">Total invested capital</p>
            </div>

            {/* Available Cash */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg bg-emerald-50 flex items-center justify-center">
                    <Wallet className="w-4 h-4 text-emerald-600" />
                  </div>
                  <span className="text-xs font-medium text-gray-600">Available Cash</span>
                </div>
              </div>
              <p className="text-xl sm:text-2xl font-bold text-emerald-600 leading-tight">
                {formatCurrency(holdings.summary.available_cash)}
              </p>
              <p className="text-xs text-emerald-600 mt-1">Instantly deployable</p>
            </div>

            {/* Total P&L */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg bg-green-50 flex items-center justify-center">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-xs font-medium text-gray-600">Total P&L</span>
                </div>
              </div>
              <p
                className={`text-xl sm:text-2xl font-bold leading-tight ${
                  holdings.summary.total_pnl >= 0 ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {formatCurrency(holdings.summary.total_pnl)}
              </p>
              <p
                className={`text-xs mt-1 ${
                  holdings.summary.total_pnl >= 0 ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {holdings.summary.pnl_percentage >= 0 ? '+' : ''}
                {holdings.summary.pnl_percentage.toFixed(2)}% overall
              </p>
            </div>

            {/* Diversification / Risk combined card */}
            <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl p-4 sm:p-5 text-white flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <PieChart className="w-4 h-4 text-white" />
                  <span className="text-xs font-semibold tracking-wide uppercase">Risk & Diversity</span>
                </div>
              </div>
              <div className="flex items-end justify-between gap-4">
                {riskMetrics && (
                  <div>
                    <p className="text-2xl font-bold">{riskMetrics.volatility.toFixed(1)}%</p>
                    <p className="text-[11px] text-blue-100 mt-1">Volatility</p>
                  </div>
                )}
                {diversificationScore && (
                  <div className="text-right">
                    <p className="text-2xl font-bold">{diversificationScore.score}/100</p>
                    <p className="text-[11px] text-blue-100 mt-1">{diversificationScore.rating}</p>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Margin overview */}
        {holdings && holdings.summary.total_margin != null && (
          <section className="bg-white border border-gray-200 rounded-xl p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-indigo-50 flex items-center justify-center">
                  <CreditCard className="w-4 h-4 text-indigo-600" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-gray-900">Margin Overview</h2>
                  <p className="text-xs text-gray-500">Track how much of your margin is used</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <MetricLine
                label="Total Margin"
                value={formatCurrency(holdings.summary.total_margin)}
                color="text-indigo-600"
              />
              <MetricLine
                label="Used Margin"
                value={formatCurrency(holdings.summary.used_margin || 0)}
                color="text-orange-600"
              />
              <MetricLine
                label="Free Cash"
                value={formatCurrency(holdings.summary.available_cash || 0)}
                color="text-emerald-600"
              />
            </div>

            {holdings.summary.total_margin &&
              holdings.summary.used_margin != null &&
              holdings.summary.total_margin > 0 && (
                <div>
                  <div className="flex items-center justify-between text-[11px] text-gray-500 mb-1.5">
                    <span>Margin utilisation</span>
                    <span>
                      {(
                        (holdings.summary.used_margin / holdings.summary.total_margin) *
                        100
                      ).toFixed(1)}
                      %
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-gray-200 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-500 transition-all"
                      style={{
                        width: `${Math.min(
                          (holdings.summary.used_margin / holdings.summary.total_margin) * 100,
                          100
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              )}
          </section>
        )}

        {/* Charts */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {sectorAllocation && sectorAllocation.length > 0 && (
            <div className="bg-white border border-gray-200 rounded-xl p-5 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-gray-900">Sector allocation</h2>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                  {sectorAllocation.length} sectors
                </span>
              </div>
              <SectorChart data={sectorAllocation} />
            </div>
          )}

          {performanceTrend && performanceTrend.length > 0 && (
            <div className="bg-white border border-gray-200 rounded-xl p-5 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-gray-900">Performance (30 days)</h2>
              </div>
              <PerformanceChart data={performanceTrend} />
            </div>
          )}
        </section>

        {/* Top movers */}
        {topMovers && (
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <TopMoversCard title="Top gainers" movers={topMovers.gainers} type="gainers" />
            <TopMoversCard title="Top losers" movers={topMovers.losers} type="losers" />
          </section>
        )}

        {/* Quick actions row – styled like dashboard quick actions */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <QuickActionCard
            color="blue"
            icon={FileText}
            title="Holdings"
            description="View all Zerodha stocks"
            onClick={() => navigate('/zerodha/holdings')}
          />
          <QuickActionCard
            color="emerald"
            icon={BarChart3}
            title="Advanced analytics"
            description="Deep portfolio breakdown"
            onClick={() => navigate('/zerodha/analytics')}
          />
          <QuickActionCard
            color="purple"
            icon={MessageSquare}
            title="AI advisor"
            description="Ask portfolio questions"
            onClick={() => navigate('/zerodha/chat')}
          />
          <button
            onClick={handleRefresh}
            disabled={refreshing || analyticsLoading || holdingsLoading}
            className="p-4 sm:p-5 rounded-xl border border-transparent bg-gradient-to-r from-blue-600 to-cyan-600 text-left group text-white shadow-sm hover:shadow-md transition-all disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="p-2.5 rounded-lg bg-white/15">
                <RefreshCw
                  className={`w-5 h-5 ${refreshing ? 'animate-spin' : ''}`}
                />
              </div>
            </div>
            <h3 className="text-sm font-semibold mb-1">Refresh data</h3>
            <p className="text-xs text-blue-100">Sync latest holdings and analytics</p>
          </button>
        </section>

        {/* Global loading overlay when fetching (same style as other pages) */}
        {(analyticsLoading || holdingsLoading) && !refreshing && (
          <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-40">
            <div className="bg-white rounded-xl border border-gray-200 px-5 py-4 flex items-center gap-3 shadow-lg">
              <Loader2 className="h-5 w-5 text-blue-600 animate-spin" />
              <span className="text-sm font-medium text-gray-800">Updating your portfolio...</span>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

const MetricLine: React.FC<{ label: string; value: string; color?: string }> = ({
  label,
  value,
  color = 'text-gray-900',
}) => (
  <div>
    <p className="text-[11px] text-gray-500 mb-1">{label}</p>
    <p className={`text-lg font-semibold ${color}`}>{value}</p>
  </div>
);

interface QuickActionProps {
  color: 'blue' | 'emerald' | 'purple';
  icon: React.ElementType;
  title: string;
  description: string;
  onClick: () => void;
}

const QuickActionCard: React.FC<QuickActionProps> = ({
  color,
  icon: Icon,
  title,
  description,
  onClick,
}) => {
  const colorMap = {
    blue: { bg: 'bg-blue-50', icon: 'text-blue-600', hoverBorder: 'hover:border-blue-300' },
    emerald: { bg: 'bg-emerald-50', icon: 'text-emerald-600', hoverBorder: 'hover:border-emerald-300' },
    purple: { bg: 'bg-purple-50', icon: 'text-purple-600', hoverBorder: 'hover:border-purple-300' },
  }[color];

  return (
    <button
      onClick={onClick}
      className={`p-4 sm:p-5 rounded-xl border border-gray-200 bg-white text-left group hover:shadow-md transition-all ${colorMap.hoverBorder}`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className={`p-2.5 rounded-lg ${colorMap.bg}`}>
          <Icon className={`w-5 h-5 ${colorMap.icon}`} />
        </div>
        <ArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 group-hover:text-gray-600 transition-transform" />
      </div>
      <h3 className="text-sm font-semibold text-gray-900 mb-1">{title}</h3>
      <p className="text-xs text-gray-600">{description}</p>
    </button>
  );
};

export default ZerodhaDashboard;
