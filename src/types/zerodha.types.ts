/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/types/zerodha.types.ts

// ============================================
// Phase 1: Core Portfolio Types
// ============================================

export interface PortfolioSummary {
  total_value: number;
  total_investment: number;
  total_pnl: number;
  pnl_percentage: number;
  holdings_count: number;
  positions_count?: number;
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
  m2m?: number;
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
// Phase 2: Analytics Types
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

export interface CompleteAnalytics {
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
// Phase 3: AI Chat Types
// ============================================

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  tool_calls?: ToolCall[];
}

export interface ToolCall {
  tool: string;
  arguments: Record<string, any>;
  result: any;
}

export interface ChatRequest {
  message: string;
  conversation_id?: string;
}

export interface ChatResponse {
  response: string;
  conversation_id: string;
  tool_calls?: ToolCall[];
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

export interface AnalysisType {
  type: 'complete' | 'risk' | 'diversification' | 'performance' | 'sectors';
  label: string;
  description: string;
  icon: string;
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
  actionable: string[];
}

// ============================================
// Auth & Connection Types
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

// ============================================
// UI State Types
// ============================================

export interface LoadingState {
  portfolio: boolean;
  analytics: boolean;
  chat: boolean;
}

export interface ErrorState {
  portfolio?: string | null;
  analytics?: string | null;
  chat?: string | null;
}
