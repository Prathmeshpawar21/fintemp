/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/pages/Zerodha/ZerodhaHoldings.tsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useZerodha, usePortfolio } from '../../hooks/useZerodha';
import HoldingsTable from '../../components/zerodha/HoldingsTable';
import { 
  ArrowLeft, 
  RefreshCw, 
  Download, 
  Search, 
  Filter,
  Loader2,
  TrendingUp,
  TrendingDown,
  Wallet,
  Package
} from 'lucide-react';

type SortField = 'symbol' | 'value' | 'pnl' | 'pnl_percentage' | 'day_change';
type SortDirection = 'asc' | 'desc';

const ZerodhaHoldings: React.FC = () => {
  const navigate = useNavigate();
  
  // ✅ Already correct: Get loading state from hook
  const { isConnected, loading: connectionLoading } = useZerodha();
  const { holdings, loading, fetchHoldings } = usePortfolio();

  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<SortField>('value');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [filterType, setFilterType] = useState<'all' | 'profit' | 'loss'>('all');

  // ✅ Already correct: Wait for loading before redirecting
  useEffect(() => {
    if (!connectionLoading && !isConnected) {
      navigate('/zerodha/connect');
    }
  }, [connectionLoading, isConnected, navigate]);

  // Fetch holdings on mount
  useEffect(() => {
    if (isConnected) {
      fetchHoldings();
    }
  }, [isConnected, fetchHoldings]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchHoldings();
    setRefreshing(false);
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const handleExport = () => {
    if (!holdings) return;

    const csv = [
      ['Symbol', 'Quantity', 'Avg Price', 'LTP', 'Current Value', 'P&L', 'P&L %', 'Day Change'].join(','),
      ...holdings.holdings.map((h) =>
        [
          h.tradingsymbol,
          h.quantity,
          h.average_price.toFixed(2),
          h.last_price.toFixed(2),
          (h.quantity * h.last_price).toFixed(2),
          h.pnl.toFixed(2),
          ((h.pnl / (h.quantity * h.average_price)) * 100).toFixed(2),
          h.day_change.toFixed(2),
        ].join(',')
      ),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `zerodha_holdings_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  // Filter and sort holdings
  const filteredHoldings = React.useMemo(() => {
    if (!holdings) return [];

    let filtered = holdings.holdings;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter((h) =>
        h.tradingsymbol.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply profit/loss filter
    if (filterType === 'profit') {
      filtered = filtered.filter((h) => h.pnl > 0);
    } else if (filterType === 'loss') {
      filtered = filtered.filter((h) => h.pnl < 0);
    }

    // Apply sorting
    filtered = [...filtered].sort((a, b) => {
      let aValue: number, bValue: number;

      switch (sortField) {
        case 'symbol':
          return sortDirection === 'asc'
            ? a.tradingsymbol.localeCompare(b.tradingsymbol)
            : b.tradingsymbol.localeCompare(a.tradingsymbol);
        case 'value':
          aValue = a.quantity * a.last_price;
          bValue = b.quantity * b.last_price;
          break;
        case 'pnl':
          aValue = a.pnl;
          bValue = b.pnl;
          break;
        case 'pnl_percentage':
          aValue = (a.pnl / (a.quantity * a.average_price)) * 100;
          bValue = (b.pnl / (b.quantity * b.average_price)) * 100;
          break;
        case 'day_change':
          aValue = a.day_change;
          bValue = b.day_change;
          break;
        default:
          return 0;
      }

      return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
    });

    return filtered;
  }, [holdings, searchQuery, sortField, sortDirection, filterType]);

  // ✅ Show loading state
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

  // ✅ Don't render if not connected (will redirect)
  if (!isConnected) {
    return null;
  }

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
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">Holdings</h1>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  {holdings
                    ? `${holdings.holdings.length} stocks • Updated ${new Date(
                        holdings.last_updated
                      ).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}`
                    : 'Loading...'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={handleExport}
                disabled={!holdings}
                className="flex items-center gap-2 px-3 sm:px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                title="Export to CSV"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Export</span>
              </button>

              <button
                onClick={handleRefresh}
                disabled={refreshing || loading}
                className="flex items-center gap-2 px-3 sm:px-4 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">{refreshing ? 'Refreshing...' : 'Refresh'}</span>
              </button>
            </div>
          </div>

          {/* Filters & Search */}
          <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search holdings..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 sm:pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Filter */}
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 flex-shrink-0" />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as any)}
                className="flex-1 sm:flex-none px-3 sm:px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              >
                <option value="all">All Holdings</option>
                <option value="profit">In Profit</option>
                <option value="loss">In Loss</option>
              </select>
            </div>

            {/* Sort */}
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm text-gray-600 whitespace-nowrap">Sort by:</span>
              <select
                value={sortField}
                onChange={(e) => handleSort(e.target.value as SortField)}
                className="flex-1 sm:flex-none px-3 sm:px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              >
                <option value="value">Value</option>
                <option value="pnl">P&L Amount</option>
                <option value="pnl_percentage">P&L %</option>
                <option value="day_change">Day Change</option>
                <option value="symbol">Symbol</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Summary Cards */}
        {holdings && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
            <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-2 mb-2">
                <Wallet className="w-4 h-4 text-blue-600" />
                <p className="text-xs sm:text-sm font-medium text-gray-600">Total Value</p>
              </div>
              <p className="text-lg sm:text-2xl font-bold text-gray-900 truncate">
                ₹{holdings.summary.total_value.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <p className="text-xs sm:text-sm font-medium text-gray-600">Total P&L</p>
              </div>
              <p
                className={`text-lg sm:text-2xl font-bold truncate ${
                  holdings.summary.total_pnl >= 0 ? 'text-green-600' : 'text-red-600'
                }`}
              >
                ₹{holdings.summary.total_pnl.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </p>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                {holdings.summary.pnl_percentage >= 0 ? '+' : ''}
                {holdings.summary.pnl_percentage.toFixed(2)}%
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-2 mb-2">
                <TrendingDown className="w-4 h-4 text-orange-600" />
                <p className="text-xs sm:text-sm font-medium text-gray-600">Day Change</p>
              </div>
              <p
                className={`text-lg sm:text-2xl font-bold truncate ${
                  holdings.summary.day_change >= 0 ? 'text-green-600' : 'text-red-600'
                }`}
              >
                ₹{holdings.summary.day_change.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-2 mb-2">
                <Package className="w-4 h-4 text-purple-600" />
                <p className="text-xs sm:text-sm font-medium text-gray-600">Holdings</p>
              </div>
              <p className="text-lg sm:text-2xl font-bold text-gray-900">
                {filteredHoldings.length}
                {filteredHoldings.length !== holdings.holdings.length && (
                  <span className="text-sm text-gray-500"> / {holdings.holdings.length}</span>
                )}
              </p>
            </div>
          </div>
        )}

        {/* Holdings Table */}
        {loading && !holdings ? (
          <div className="flex items-center justify-center py-16 sm:py-20">
            <div className="text-center">
              <Loader2 className="h-10 w-10 sm:h-12 sm:w-12 text-blue-600 animate-spin mx-auto mb-4" />
              <p className="text-gray-600 font-medium text-sm sm:text-base">Loading holdings...</p>
              <p className="text-xs sm:text-sm text-gray-500 mt-2">Please wait</p>
            </div>
          </div>
        ) : holdings && filteredHoldings.length > 0 ? (
          <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200">
            <HoldingsTable 
              holdings={filteredHoldings} 
              onSort={handleSort}
              sortField={sortField}
              sortDirection={sortDirection}
            />
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-sm p-8 sm:p-12 text-center border border-gray-200">
            <Search className="w-12 h-12 sm:w-16 sm:h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-base sm:text-lg font-medium text-gray-900 mb-2">No holdings found</p>
            <p className="text-sm sm:text-base text-gray-600">
              {searchQuery || filterType !== 'all'
                ? 'Try adjusting your filters'
                : 'Your holdings will appear here'}
            </p>
            {(searchQuery || filterType !== 'all') && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setFilterType('all');
                }}
                className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg transition-colors"
              >
                Clear Filters
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ZerodhaHoldings;
