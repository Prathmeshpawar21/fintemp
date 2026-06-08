/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/api/zerodhaApi.ts
import api from './api';
import { AxiosResponse } from 'axios';

// ============================================
// Phase 1: Core Portfolio Types
// ============================================
export interface ZerodhaConnectionStatus {
  is_connected: boolean;
  is_authenticated: boolean;
  session_id?: string;
  connected_at?: string;
  user_name?: string;
  profile?: any;
}

export interface ZerodhaLoginResponse {
  login_url: string;
  session_id: string;
  message: string;
  expires_in: number;
}

export interface PortfolioSummary {
  total_value: number;
  total_investment: number;
  total_pnl: number;
  pnl_percentage: number;
  holdings_count: number;
  positions_count: number;
  day_change: number;
  day_change_percentage: number;
}

export interface HoldingItem {
  tradingsymbol: string;
  exchange: string;
  quantity: number;
  average_price: number;
  last_price: number;
  close_price: number;
  pnl: number;
  day_change: number;
  day_change_percentage: number;
}

export interface HoldingsResponse {
  summary: PortfolioSummary;
  holdings: HoldingItem[];
  last_updated: string;
}

export interface PositionItem {
  tradingsymbol: string;
  exchange: string;
  product: string;
  quantity: number;
  average_price: number;
  last_price: number;
  pnl: number;
  m2m: number;
}

export interface PositionsResponse {
  net_positions: PositionItem[];
  day_positions: PositionItem[];
  total_pnl: number;
}

export interface MarginResponse {
  equity: {
    available: {
      adhoc_margin: number;
      cash: number;
      collateral: number;
      intraday_payin: number;
      live_balance: number;
    };
    utilised: {
      debits: number;
      exposure: number;
      m2m_realised: number;
      m2m_unrealised: number;
      option_premium: number;
      payout: number;
      span: number;
      holding_sales: number;
      turnover: number;
    };
    net: number;
  };
}

// ============================================
// Phase 2: Analytics Types (NEW)
// ============================================
export interface SectorAllocation {
  sector: string;
  value: number;
  percentage: number;
  count: number;
  pnl?: number;
  pnl_percentage?: number;
}

export interface TopMover {
  tradingsymbol: string;
  pnl: number;
  pnl_percentage: number;
  current_value: number;
  quantity?: number;
}

export interface PerformanceTrend {
  date: string;
  portfolio_value: number;
  pnl: number;
  pnl_percentage?: number;
}

export interface RiskMetrics {
  volatility: number;
  beta: number;
  sharpe_ratio: number;
  max_drawdown: number;
  var_95: number;
  data_points: number;
  risk_level?: string;
}

export interface DiversificationScore {
  score: number;
  rating: string;
  stocks_count: number;
  sectors_count: number;
  top_holding_percentage: number;
  concentration_risk: string;
  recommendations: string[];
}

export interface BenchmarkComparison {
  portfolio_return: number;
  nifty50_return: number;
  sensex_return: number;
  outperformance_nifty: number;
  outperformance_sensex: number;
  is_outperforming: boolean;
  period_days: number;
}

export interface ReturnsAnalysis {
  absolute_return: number;
  absolute_return_percentage: number;
  period_returns: {
    one_month: number;
    three_months: number;
    six_months: number;
    one_year: number;
  };
  cagr: number;
  total_invested: number;
  current_value: number;
}

export interface AnalyticsSummary {
  sector_allocation: SectorAllocation[];
  top_gainers: TopMover[];
  top_losers: TopMover[];
  performance_trend: PerformanceTrend[];
  risk_metrics?: RiskMetrics;
  diversification_score?: DiversificationScore;
  benchmark_comparison?: BenchmarkComparison;
  returns_analysis?: ReturnsAnalysis;
}

// ============================================
// Phase 3: AI Chat Types (NEW)
// ============================================
export interface ChatRequest {
  message: string;
  conversation_id?: string;
}

export interface ChatResponse {
  response: string;
  conversation_id: string;
  tool_calls?: any[];
  data?: any;
  timestamp?: string;
}

export interface ChatSuggestions {
  overview: string[];
  analysis: string[];
  performance: string[];
  recommendations: string[];
  personalized?: string[];
}

export interface ChatInsights {
  insights: string;
  generated_at: string;
  tool_calls: number;
}

export interface AICapabilities {
  tools: Array<{
    name: string;
    description: string;
    parameters?: any;
  }>;
  total_tools: number;
  categories: string[];
}

export interface ExampleQuestions {
  beginner: string[];
  intermediate: string[];
  advanced: string[];
  actionable?: string[];
}

// ============================================
// API Functions
// ============================================

const BASE_PATH = '/zerodha';

export const zerodhaApi = {
  // ============================================
  // Authentication
  // ============================================
  
  /**
   * Initiate Zerodha connection - Get login URL
   */
  connectAccount: async (): Promise<ZerodhaLoginResponse> => {
    const response: AxiosResponse<ZerodhaLoginResponse> = await api.post(
      `${BASE_PATH}/auth/connect`
    );
    return response.data;
  },

  /**
   * Check connection status (polling endpoint)
   */
  checkConnectionStatus: async (): Promise<ZerodhaConnectionStatus> => {
    const response: AxiosResponse<ZerodhaConnectionStatus> = await api.get(
      `${BASE_PATH}/auth/status`
    );
    return response.data;
  },

  /**
   * Disconnect Zerodha account
   */
  disconnectAccount: async (): Promise<{ message: string; status: string }> => {
    const response = await api.delete(`${BASE_PATH}/auth/disconnect`);
    return response.data;
  },

  /**
   * Get Zerodha profile
   */
  getProfile: async (): Promise<any> => {
    const response = await api.get(`${BASE_PATH}/auth/profile`);
    return response.data;
  },

  // ============================================
  // Portfolio (Phase 1)
  // ============================================

  /**
   * Get portfolio summary
   */
  getPortfolioSummary: async (): Promise<{
    summary: PortfolioSummary;
    last_updated: string;
  }> => {
    const response = await api.get(`${BASE_PATH}/portfolio/summary`);
    return response.data;
  },

  /**
   * Get all holdings
   */
  getHoldings: async (): Promise<HoldingsResponse> => {
    const response: AxiosResponse<HoldingsResponse> = await api.get(
      `${BASE_PATH}/portfolio/holdings`
    );
    return response.data;
  },

  /**
   * Get positions
   */
  getPositions: async (): Promise<PositionsResponse> => {
    const response: AxiosResponse<PositionsResponse> = await api.get(
      `${BASE_PATH}/portfolio/positions`
    );
    return response.data;
  },

  /**
   * Get account margins
   */
  getMargins: async (): Promise<MarginResponse> => {
    const response = await api.get(`${BASE_PATH}/portfolio/margins`);
    return response.data;
  },

  // ============================================
  // Analytics (Phase 2)
  // ============================================

  /**
   * Get sector allocation
   */
  getSectorAllocation: async (): Promise<SectorAllocation[]> => {
    const response: AxiosResponse<SectorAllocation[]> = await api.get(
      `${BASE_PATH}/analytics/sector-allocation`
    );
    return response.data;
  },

  /**
   * Get top movers (gainers/losers)
   */
  getTopMovers: async (limit: number = 5): Promise<{
    gainers: TopMover[];
    losers: TopMover[];
  }> => {
    const response = await api.get(`${BASE_PATH}/analytics/top-movers`, {
      params: { limit },
    });
    return response.data;
  },

  /**
   * Get performance trend
   */
  getPerformanceTrend: async (days: number = 30): Promise<PerformanceTrend[]> => {
    const response: AxiosResponse<PerformanceTrend[]> = await api.get(
      `${BASE_PATH}/analytics/performance-trend`,
      { params: { days } }
    );
    return response.data;
  },

  /**
   * Get risk metrics (NEW - Phase 2)
   */
  getRiskMetrics: async (): Promise<RiskMetrics> => {
    const response: AxiosResponse<RiskMetrics> = await api.get(
      `${BASE_PATH}/analytics/risk-metrics`
    );
    return response.data;
  },

  /**
   * Get diversification score (NEW - Phase 2)
   */
  getDiversificationScore: async (): Promise<DiversificationScore> => {
    const response: AxiosResponse<DiversificationScore> = await api.get(
      `${BASE_PATH}/analytics/diversification`
    );
    return response.data;
  },

  /**
   * Get benchmark comparison (NEW - Phase 2)
   */
  getBenchmarkComparison: async (days: number = 30): Promise<BenchmarkComparison> => {
    const response: AxiosResponse<BenchmarkComparison> = await api.get(
      `${BASE_PATH}/analytics/benchmark-comparison`,
      { params: { days } }
    );
    return response.data;
  },

  /**
   * Get returns analysis (NEW - Phase 2)
   */
  getReturnsAnalysis: async (): Promise<ReturnsAnalysis> => {
    const response: AxiosResponse<ReturnsAnalysis> = await api.get(
      `${BASE_PATH}/analytics/returns`
    );
    return response.data;
  },

  /**
   * Get complete analytics (all metrics in one call)
   */
  getCompleteAnalytics: async (): Promise<AnalyticsSummary> => {
    const response: AxiosResponse<AnalyticsSummary> = await api.get(
      `${BASE_PATH}/analytics/complete`
    );
    return response.data;
  },

  /**
   * Get analytics summary (quick overview)
   */
  getAnalyticsSummary: async (): Promise<any> => {
    const response = await api.get(`${BASE_PATH}/analytics/summary`);
    return response.data;
  },

  // ============================================
  // AI Chat (Phase 3)
  // ============================================

  /**
   * Send chat message (main chat endpoint)
   */
  sendChatMessage: async (request: ChatRequest): Promise<ChatResponse> => {
    const response: AxiosResponse<ChatResponse> = await api.post(
      `${BASE_PATH}/chat/message`,
      request
    );
    return response.data;
  },

  /**
   * Quick ask (single question, no conversation context) (NEW - Phase 3)
   */
  quickAsk: async (question: string): Promise<{
    question: string;
    answer: string;
    tool_calls_count: number;
  }> => {
    const response = await api.get(`${BASE_PATH}/chat/ask`, {
      params: { question },
    });
    return response.data;
  },

  /**
   * Get smart question suggestions (NEW - Phase 3)
   */
  getChatSuggestions: async (): Promise<ChatSuggestions> => {
    const response: AxiosResponse<ChatSuggestions> = await api.get(
      `${BASE_PATH}/chat/suggestions`
    );
    return response.data;
  },

  /**
   * Get auto-generated portfolio insights (NEW - Phase 3)
   */
  getPortfolioInsights: async (): Promise<ChatInsights> => {
    const response: AxiosResponse<ChatInsights> = await api.get(
      `${BASE_PATH}/chat/insights`
    );
    return response.data;
  },

  /**
   * Get structured analysis (NEW - Phase 3)
   * @param analysisType - 'complete' | 'risk' | 'diversification' | 'performance' | 'sectors'
   */
  analyzePortfolio: async (analysisType: string): Promise<{
    analysis_type: string;
    analysis: string;
    generated_at: string;
  }> => {
    const response = await api.get(`${BASE_PATH}/chat/analyze`, {
      params: { analysis_type: analysisType },
    });
    return response.data;
  },

  /**
   * Get AI capabilities (NEW - Phase 3)
   */
  getAICapabilities: async (): Promise<AICapabilities> => {
    const response: AxiosResponse<AICapabilities> = await api.get(
      `${BASE_PATH}/chat/capabilities`
    );
    return response.data;
  },

  /**
   * Get example questions (NEW - Phase 3)
   */
  getExampleQuestions: async (): Promise<ExampleQuestions> => {
    const response: AxiosResponse<ExampleQuestions> = await api.get(
      `${BASE_PATH}/chat/examples`
    );
    return response.data;
  },

  /**
   * Get chat history
   */
  getChatHistory: async (limit: number = 50): Promise<any> => {
    const response = await api.get(`${BASE_PATH}/chat/history`, {
      params: { limit },
    });
    return response.data;
  },

  /**
   * Clear chat history (NEW - Phase 3)
   */
  clearChatHistory: async (): Promise<{ message: string; status: string }> => {
    const response = await api.delete(`${BASE_PATH}/chat/history`);
    return response.data;
  },
};

export default zerodhaApi;
