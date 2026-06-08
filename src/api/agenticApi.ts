/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

import api from './api';
import {
  ChatRequest,
  ChatResponse,
  ConversationHistory,
  ConversationList,
  ExpenseAnalysisRequest,
  PortfolioAnalysisRequest,
  TaxCalculationRequest,
  ComprehensiveAnalysis,
} from '../types/agentic.types';

// Base API URL
const AGENTIC_BASE = '';

// ==========================================
// CHAT API
// ==========================================

export const chatApi = {
  /**
   * Send message to AI agent
   */
  sendMessage: async (request: ChatRequest): Promise<ChatResponse> => {
    const response = await api.post<ChatResponse>(`${AGENTIC_BASE}/chat/message`, request);
    return response.data;
  },

  /**
   * Get list of conversations
   */
  getConversations: async (limit = 20, offset = 0): Promise<ConversationList> => {
    const response = await api.get<ConversationList>(`${AGENTIC_BASE}/chat/conversations`, {
      params: { limit, offset },
    });
    return response.data;
  },

  /**
   * Get conversation history
   */
  getConversationHistory: async (
    conversationId: string,
    limit = 50
  ): Promise<ConversationHistory> => {
    const response = await api.get<ConversationHistory>(
      `${AGENTIC_BASE}/chat/conversations/${conversationId}`,
      { params: { limit } }
    );
    return response.data;
  },

  /**
   * Delete conversation
   */
  deleteConversation: async (conversationId: string): Promise<{ message: string }> => {
    const response = await api.delete<{ message: string }>(
      `${AGENTIC_BASE}/chat/conversations/${conversationId}`
    );
    return response.data;
  },
};

// ==========================================
// EXPENSE AGENT API
// ==========================================

export const expenseAgentApi = {
  /**
   * Analyze expenses
   */
  analyze: async (request: ExpenseAnalysisRequest): Promise<ChatResponse> => {
    const response = await api.post<ChatResponse>(
      `${AGENTIC_BASE}/expense-agent/analyze`,
      request
    );
    return response.data;
  },

  /**
   * Get savings opportunities
   */
  getSavingsOpportunities: async (): Promise<{ response: string }> => {
    const response = await api.get<{ response: string }>(
      `${AGENTIC_BASE}/expense-agent/savings-opportunities`
    );
    return response.data;
  },
};

// ==========================================
// PORTFOLIO AGENT API
// ==========================================

export const portfolioAgentApi = {
  /**
   * Analyze portfolio
   */
  analyze: async (request: PortfolioAnalysisRequest): Promise<ChatResponse> => {
    const response = await api.post<ChatResponse>(
      `${AGENTIC_BASE}/portfolio-agent/analyze`,
      request
    );
    return response.data;
  },

  /**
   * Get portfolio allocation
   */
  getAllocation: async (): Promise<{
    allocation: Record<string, { amount: number; percentage: number }>;
    total_value: number;
    investments_count: number;
  }> => {
    const response = await api.get(`${AGENTIC_BASE}/portfolio-agent/allocation`);
    return response.data;
  },

  /**
   * Get rebalancing recommendations
   */
  getRebalancing: async (): Promise<{ response: string; recommendations: any[] }> => {
    const response = await api.post(`${AGENTIC_BASE}/portfolio-agent/rebalance`);
    return response.data;
  },

  /**
   * Get portfolio performance
   */
  getPerformance: async (): Promise<{
    total_value: number;
    total_invested: number;
    total_returns: number;
    return_percentage: number;
    investments_count: number;
  }> => {
    const response = await api.get(`${AGENTIC_BASE}/portfolio-agent/performance`);
    return response.data;
  },
};

// ==========================================
// TAX AGENT API
// ==========================================

export const taxAgentApi = {
  /**
   * Calculate tax
   */
  calculate: async (request: TaxCalculationRequest): Promise<ChatResponse> => {
    const response = await api.post<ChatResponse>(`${AGENTIC_BASE}/tax-agent/calculate`, request);
    return response.data;
  },

  /**
   * Compare tax regimes
   */
  compareRegimes: async (
    income: number,
    deductions = 0
  ): Promise<{
    income: number;
    deductions: number;
    comparison: any;
    recommendation: string;
    savings: number;
  }> => {
    const response = await api.get(`${AGENTIC_BASE}/tax-agent/regime-comparison`, {
      params: { income, deductions },
    });
    return response.data;
  },

  /**
   * Get tax optimization
   */
  optimize: async (): Promise<{ response: string; recommendations: any[] }> => {
    const response = await api.post(`${AGENTIC_BASE}/tax-agent/optimize`);
    return response.data;
  },

  /**
   * Get tax deductions
   */
  getDeductions: async (): Promise<{
    deductions: any[];
    total: number;
    available_limits: Record<string, number>;
  }> => {
    const response = await api.get(`${AGENTIC_BASE}/tax-agent/deductions`);
    return response.data;
  },

  /**
   * Get tax saving opportunities
   */
  getSavingsOpportunities: async (): Promise<{
    tips: string[];
    sections: Record<string, string>;
  }> => {
    const response = await api.get(`${AGENTIC_BASE}/tax-agent/savings-opportunities`);
    return response.data;
  },
};

// ==========================================
// WORKFLOWS API
// ==========================================

export const workflowsApi = {
  /**
   * Run comprehensive analysis (all agents)
   */
  comprehensiveAnalysis: async (): Promise<ComprehensiveAnalysis> => {
    const response = await api.post<ComprehensiveAnalysis>(
      `${AGENTIC_BASE}/workflows/comprehensive-analysis`
    );
    return response.data;
  },

  /**
   * Health check
   */
  healthCheck: async (): Promise<{
    status: string;
    workflows: Record<string, string>;
  }> => {
    const response = await api.get(`${AGENTIC_BASE}/workflows/health-check`);
    return response.data;
  },
};

// Export all APIs
export const agenticApi = {
  chat: chatApi,
  expense: expenseAgentApi,
  portfolio: portfolioAgentApi,
  tax: taxAgentApi,
  workflows: workflowsApi,
};

export default agenticApi;
