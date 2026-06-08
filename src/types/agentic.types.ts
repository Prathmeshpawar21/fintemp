/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// ==========================================
// CHAT TYPES
// ==========================================

export interface ChatRequest {
  message: string;
  conversation_id?: string;
  context?: Record<string, any>;
}

export interface ChatResponse {
  conversation_id: string;
  message_id: string;
  response: string;
  agent_used?: string;
  tools_called?: string[];
  tokens_used: number;
  response_time_ms: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  created_at: string;
}

export interface Conversation {
  id: string;
  title: string;
  message_count: number;
  is_pinned: boolean;
  created_at: string;
  updated_at: string;
}

export interface ConversationHistory {
  conversation: {
    id: string;
    title: string;
    created_at: string;
    message_count: number;
  };
  messages: ChatMessage[];
}

export interface ConversationList {
  conversations: Conversation[];
  total: number;
  limit?: number;
  offset?: number;
}

// ==========================================
// AGENT REQUEST TYPES
// ==========================================

export interface ExpenseAnalysisRequest {
  period: 'current_month' | 'last_month' | 'last_3_months';
  include_recommendations: boolean;
}

export interface PortfolioAnalysisRequest {
  include_rebalancing: boolean;
  include_recommendations: boolean;
}

export interface TaxCalculationRequest {
  financial_year: string;
  regime?: 'old' | 'new';
}

export interface DebtAnalysisRequest {
  include_payoff_strategy: boolean;
  extra_monthly_budget: number;
}

// ==========================================
// ANALYSIS RESPONSE TYPES
// ==========================================

export interface ExpenseAnalysis {
  summary: {
    income: number;
    expenses: number;
    savings: number;
    savings_rate: number;
  };
  category_breakdown: Record<string, number>;
  high_spending_categories: string[];
  ai_analysis: string;
  recommendations?: string[];
}

export interface PortfolioAnalysis {
  summary: {
    total_value: number;
    total_invested: number;
    returns: number;
    return_percentage: number;
  };
  current_allocation: Record<string, { amount: number; percentage: number }>;
  target_allocation: Record<string, number>;
  rebalancing_needed: boolean;
  rebalancing_actions: any[];
  ai_analysis: string;
  investments: any[];
}

export interface TaxCalculation {
  income: number;
  current_regime: string;
  regime_comparison: {
    old_regime: number;
    new_regime: number;
    recommended: string;
    savings: number;
  };
  new_regime: number;
  old_regime: number;
  deductions: any[];
  recommendation: string;
  ai_analysis: string;
  tax_saving_tips?: string[];
}

export interface ComprehensiveAnalysis {
  success: boolean;
  analysis_complete: boolean;
  results: {
    expenses?: ExpenseAnalysis;
    portfolio?: PortfolioAnalysis;
    tax?: TaxCalculation;
  };
  summary: {
    financial_health_score: number;
    key_insights: string[];
    priority_actions: string[];
    areas_analyzed: number;
  };
}

// ==========================================
// WORKFLOW TYPES
// ==========================================

export interface WorkflowExecutionRequest {
  workflow_type: string;
  parameters?: Record<string, any>;
}

export interface WorkflowExecutionResponse {
  id: string;
  workflow_id: string;
  workflow_type: string;
  status: string;
  result?: Record<string, any>;
  error?: string;
  created_at: string;
  updated_at: string;
  is_deleted: boolean;
}
