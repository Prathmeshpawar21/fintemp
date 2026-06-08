/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/hooks/useZerodha.ts
import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext'; // ✅ ADD THIS IMPORT
import zerodhaApi, {
  ZerodhaConnectionStatus,
  HoldingsResponse,
  PositionsResponse,
  SectorAllocation,
  TopMover,
  PerformanceTrend,
  RiskMetrics,
  DiversificationScore,
  BenchmarkComparison,
  ReturnsAnalysis,
  ChatRequest,
  ChatResponse,
  ChatSuggestions,
  ChatInsights,
} from '../api/zerodhaApi';

// ============================================
// Connection Hook
// ============================================
export const useZerodha = () => {
  const { state } = useAuth();   // ✅ Now safe – never throws
  const hasStocksAccess = state.unlockedFeatures.includes('stocks');

  const [connectionStatus, setConnectionStatus] = useState<ZerodhaConnectionStatus>({
    is_connected: false,
    is_authenticated: false,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const checkStatus = useCallback(async () => {
    if (!hasStocksAccess) {
      setConnectionStatus({ is_connected: false, is_authenticated: false });
      setLoading(false);
      return null;
    }

    setLoading(true);
    try {
      const status = await zerodhaApi.checkConnectionStatus();
      setConnectionStatus(status);
      return status;
    } catch (err: any) {
      console.error('Failed to check status:', err);
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, [hasStocksAccess]);

  useEffect(() => {
    checkStatus();
  }, [checkStatus]);

  const connect = async (): Promise<string | null> => {
    if (!hasStocksAccess) {
      setError('Stocks feature not available on your current plan.');
      return null;
    }

    setLoading(true);
    setError(null);
    try {
      const response = await zerodhaApi.connectAccount();
      return response.login_url;
    } catch (err: any) {
      setError(err.message || 'Failed to initiate connection');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const disconnect = async (): Promise<boolean> => {
    if (!hasStocksAccess) return false;

    setLoading(true);
    setError(null);
    try {
      await zerodhaApi.disconnectAccount();
      setConnectionStatus({
        is_connected: false,
        is_authenticated: false,
      });
      return true;
    } catch (err: any) {
      setError(err.message || 'Failed to disconnect');
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    connectionStatus,
    loading,
    error,
    connect,
    disconnect,
    checkStatus,
    isConnected: connectionStatus.is_authenticated,
  };
};

// ============================================
// Portfolio Hook (Phase 1)
// ============================================
export const usePortfolio = () => {
  const { state } = useAuth();
  const hasStocksAccess = state.unlockedFeatures.includes('stocks');

  const [holdings, setHoldings] = useState<HoldingsResponse | null>(null);
  const [positions, setPositions] = useState<PositionsResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchHoldings = useCallback(async () => {
    if (!hasStocksAccess) return null;

    setLoading(true);
    setError(null);
    try {
      const data = await zerodhaApi.getHoldings();
      setHoldings(data);
      return data;
    } catch (err: any) {
      setError(err.message || 'Failed to fetch holdings');
      return null;
    } finally {
      setLoading(false);
    }
  }, [hasStocksAccess]);

  const fetchPositions = useCallback(async () => {
    if (!hasStocksAccess) return null;

    setLoading(true);
    setError(null);
    try {
      const data = await zerodhaApi.getPositions();
      setPositions(data);
      return data;
    } catch (err: any) {
      setError(err.message || 'Failed to fetch positions');
      return null;
    } finally {
      setLoading(false);
    }
  }, [hasStocksAccess]);

  return {
    holdings,
    positions,
    loading,
    error,
    fetchHoldings,
    fetchPositions,
  };
};

// ============================================
// Analytics Hook (Phase 2 - Enhanced)
// ============================================
export const useAnalytics = () => {
  const { state } = useAuth();
  const hasStocksAccess = state.unlockedFeatures.includes('stocks');

  const [sectorAllocation, setSectorAllocation] = useState<SectorAllocation[]>([]);
  const [topMovers, setTopMovers] = useState<{ gainers: TopMover[]; losers: TopMover[] } | null>(null);
  const [performanceTrend, setPerformanceTrend] = useState<PerformanceTrend[]>([]);
  const [riskMetrics, setRiskMetrics] = useState<RiskMetrics | null>(null);
  const [diversificationScore, setDiversificationScore] = useState<DiversificationScore | null>(null);
  const [benchmarkComparison, setBenchmarkComparison] = useState<BenchmarkComparison | null>(null);
  const [returnsAnalysis, setReturnsAnalysis] = useState<ReturnsAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCompleteAnalytics = useCallback(async () => {
    if (!hasStocksAccess) return null;

    setLoading(true);
    setError(null);
    try {
      const data = await zerodhaApi.getCompleteAnalytics();
      setSectorAllocation(data.sector_allocation || []);
      setTopMovers({ gainers: data.top_gainers || [], losers: data.top_losers || [] });
      setPerformanceTrend(data.performance_trend || []);
      setRiskMetrics(data.risk_metrics || null);
      setDiversificationScore(data.diversification_score || null);
      setBenchmarkComparison(data.benchmark_comparison || null);
      setReturnsAnalysis(data.returns_analysis || null);
      return data;
    } catch (err: any) {
      setError(err.message || 'Failed to fetch analytics');
      return null;
    } finally {
      setLoading(false);
    }
  }, [hasStocksAccess]);

  const fetchSectorAllocation = useCallback(async () => {
    if (!hasStocksAccess) return null;
    try {
      const data = await zerodhaApi.getSectorAllocation();
      setSectorAllocation(data);
      return data;
    } catch (err: any) {
      console.error('Failed to fetch sector allocation:', err);
      return null;
    }
  }, [hasStocksAccess]);

  const fetchTopMovers = useCallback(async (limit: number = 5) => {
    if (!hasStocksAccess) return null;
    try {
      const data = await zerodhaApi.getTopMovers(limit);
      setTopMovers(data);
      return data;
    } catch (err: any) {
      console.error('Failed to fetch top movers:', err);
      return null;
    }
  }, [hasStocksAccess]);

  const fetchPerformanceTrend = useCallback(async (days: number = 30) => {
    if (!hasStocksAccess) return null;
    try {
      const data = await zerodhaApi.getPerformanceTrend(days);
      setPerformanceTrend(data);
      return data;
    } catch (err: any) {
      console.error('Failed to fetch performance trend:', err);
      return null;
    }
  }, [hasStocksAccess]);

  const fetchRiskMetrics = useCallback(async () => {
    if (!hasStocksAccess) return null;
    try {
      const data = await zerodhaApi.getRiskMetrics();
      setRiskMetrics(data);
      return data;
    } catch (err: any) {
      console.error('Failed to fetch risk metrics:', err);
      return null;
    }
  }, [hasStocksAccess]);

  const fetchDiversificationScore = useCallback(async () => {
    if (!hasStocksAccess) return null;
    try {
      const data = await zerodhaApi.getDiversificationScore();
      setDiversificationScore(data);
      return data;
    } catch (err: any) {
      console.error('Failed to fetch diversification score:', err);
      return null;
    }
  }, [hasStocksAccess]);

  const fetchBenchmarkComparison = useCallback(async (days: number = 30) => {
    if (!hasStocksAccess) return null;
    try {
      const data = await zerodhaApi.getBenchmarkComparison(days);
      setBenchmarkComparison(data);
      return data;
    } catch (err: any) {
      console.error('Failed to fetch benchmark comparison:', err);
      return null;
    }
  }, [hasStocksAccess]);

  const fetchReturnsAnalysis = useCallback(async () => {
    if (!hasStocksAccess) return null;
    try {
      const data = await zerodhaApi.getReturnsAnalysis();
      setReturnsAnalysis(data);
      return data;
    } catch (err: any) {
      console.error('Failed to fetch returns analysis:', err);
      return null;
    }
  }, [hasStocksAccess]);

  return {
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
    fetchSectorAllocation,
    fetchTopMovers,
    fetchPerformanceTrend,
    fetchRiskMetrics,
    fetchDiversificationScore,
    fetchBenchmarkComparison,
    fetchReturnsAnalysis,
  };
};

// ============================================
// AI Chat Hook (Phase 3 - NEW)
// ============================================
export const useZerodhaChat = () => {
  const { state } = useAuth();
  const hasStocksAccess = state.unlockedFeatures.includes('stocks');

  const [suggestions, setSuggestions] = useState<ChatSuggestions | null>(null);
  const [insights, setInsights] = useState<ChatInsights | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(async (request: ChatRequest): Promise<ChatResponse> => {
    if (!hasStocksAccess) throw new Error('Stocks feature not available');
    setLoading(true);
    setError(null);
    try {
      const response = await zerodhaApi.sendChatMessage(request);
      return response;
    } catch (err: any) {
      setError(err.message || 'Failed to send message');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [hasStocksAccess]);

  const quickAsk = useCallback(async (question: string) => {
    if (!hasStocksAccess) throw new Error('Stocks feature not available');
    setLoading(true);
    setError(null);
    try {
      const response = await zerodhaApi.quickAsk(question);
      return response;
    } catch (err: any) {
      setError(err.message || 'Failed to get answer');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [hasStocksAccess]);

  const fetchSuggestions = useCallback(async () => {
    if (!hasStocksAccess) return null;
    try {
      const data = await zerodhaApi.getChatSuggestions();
      setSuggestions(data);
      return data;
    } catch (err: any) {
      console.error('Failed to fetch suggestions:', err);
      return null;
    }
  }, [hasStocksAccess]);

  const fetchInsights = useCallback(async () => {
    if (!hasStocksAccess) return null;
    setLoading(true);
    try {
      const data = await zerodhaApi.getPortfolioInsights();
      setInsights(data);
      return data;
    } catch (err: any) {
      setError(err.message || 'Failed to fetch insights');
      return null;
    } finally {
      setLoading(false);
    }
  }, [hasStocksAccess]);

  const analyzePortfolio = useCallback(async (analysisType: string) => {
    if (!hasStocksAccess) throw new Error('Stocks feature not available');
    setLoading(true);
    setError(null);
    try {
      const response = await zerodhaApi.analyzePortfolio(analysisType);
      return response;
    } catch (err: any) {
      setError(err.message || 'Failed to analyze portfolio');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [hasStocksAccess]);

  const fetchCapabilities = useCallback(async () => {
    if (!hasStocksAccess) return null;
    try {
      const data = await zerodhaApi.getAICapabilities();
      return data;
    } catch (err: any) {
      console.error('Failed to fetch capabilities:', err);
      return null;
    }
  }, [hasStocksAccess]);

  const fetchExamples = useCallback(async () => {
    if (!hasStocksAccess) return null;
    try {
      const data = await zerodhaApi.getExampleQuestions();
      return data;
    } catch (err: any) {
      console.error('Failed to fetch examples:', err);
      return null;
    }
  }, [hasStocksAccess]);

  return {
    suggestions,
    insights,
    loading,
    error,
    sendMessage,
    quickAsk,
    fetchSuggestions,
    fetchInsights,
    analyzePortfolio,
    fetchCapabilities,
    fetchExamples,
  };
};

// ============================================
// Combined Hook (All-in-One)
// ============================================
export const useZerodhaComplete = () => {
  const connection = useZerodha();
  const portfolio = usePortfolio();
  const analytics = useAnalytics();
  const chat = useZerodhaChat();

  const fetchAll = useCallback(async () => {
    if (!connection.isConnected) return;
    await Promise.all([
      portfolio.fetchHoldings(),
      analytics.fetchCompleteAnalytics(),
      chat.fetchSuggestions(),
    ]);
  }, [connection.isConnected]);

  return {
    connection,
    portfolio,
    analytics,
    chat,
    fetchAll,
  };
};