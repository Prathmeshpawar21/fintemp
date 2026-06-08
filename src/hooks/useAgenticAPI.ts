/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

import { useState } from 'react';
import { agenticApi } from '../api/agenticApi';
import {
  ChatRequest,
  ChatResponse,
  ConversationList,
  ConversationHistory,
  ExpenseAnalysisRequest,
  PortfolioAnalysisRequest,
  TaxCalculationRequest,
  ComprehensiveAnalysis,
} from '../types/agentic.types';
import toast from 'react-hot-toast';

// ==========================================
// CHAT HOOK
// ==========================================

export const useChatAgent = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = async (request: ChatRequest): Promise<ChatResponse | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await agenticApi.chat.sendMessage(request);
      return response;
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || 'Failed to send message';
      setError(errorMsg);
      toast.error(errorMsg);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getConversations = async (limit = 20, offset = 0): Promise<ConversationList | null> => {
    setLoading(true);
    setError(null);
    try {
      return await agenticApi.chat.getConversations(limit, offset);
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || 'Failed to fetch conversations';
      setError(errorMsg);
      toast.error(errorMsg);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getConversationHistory = async (
    conversationId: string,
    limit = 50
  ): Promise<ConversationHistory | null> => {
    setLoading(true);
    setError(null);
    try {
      return await agenticApi.chat.getConversationHistory(conversationId, limit);
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || 'Failed to fetch history';
      setError(errorMsg);
      toast.error(errorMsg);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const deleteConversation = async (conversationId: string): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      await agenticApi.chat.deleteConversation(conversationId);
      toast.success('Conversation deleted');
      return true;
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || 'Failed to delete conversation';
      setError(errorMsg);
      toast.error(errorMsg);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    sendMessage,
    getConversations,
    getConversationHistory,
    deleteConversation,
    loading,
    error,
  };
};

// ==========================================
// EXPENSE AGENT HOOK
// ==========================================

export const useExpenseAgent = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const analyzeExpenses = async (request: ExpenseAnalysisRequest): Promise<ChatResponse | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await agenticApi.expense.analyze(request);
      toast.success('Expense analysis complete');
      return response;
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || 'Failed to analyze expenses';
      setError(errorMsg);
      toast.error(errorMsg);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getSavingsOpportunities = async () => {
    setLoading(true);
    setError(null);
    try {
      return await agenticApi.expense.getSavingsOpportunities();
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || 'Failed to get savings opportunities';
      setError(errorMsg);
      toast.error(errorMsg);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    analyzeExpenses,
    getSavingsOpportunities,
    loading,
    error,
  };
};

// ==========================================
// PORTFOLIO AGENT HOOK
// ==========================================

export const usePortfolioAgent = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const analyzePortfolio = async (
    request: PortfolioAnalysisRequest
  ): Promise<ChatResponse | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await agenticApi.portfolio.analyze(request);
      toast.success('Portfolio analysis complete');
      return response;
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || 'Failed to analyze portfolio';
      setError(errorMsg);
      toast.error(errorMsg);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getAllocation = async () => {
    setLoading(true);
    setError(null);
    try {
      return await agenticApi.portfolio.getAllocation();
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || 'Failed to get allocation';
      setError(errorMsg);
      toast.error(errorMsg);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getRebalancing = async () => {
    setLoading(true);
    setError(null);
    try {
      return await agenticApi.portfolio.getRebalancing();
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || 'Failed to get rebalancing';
      setError(errorMsg);
      toast.error(errorMsg);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getPerformance = async () => {
    setLoading(true);
    setError(null);
    try {
      return await agenticApi.portfolio.getPerformance();
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || 'Failed to get performance';
      setError(errorMsg);
      toast.error(errorMsg);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    analyzePortfolio,
    getAllocation,
    getRebalancing,
    getPerformance,
    loading,
    error,
  };
};

// ==========================================
// TAX AGENT HOOK
// ==========================================

export const useTaxAgent = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const calculateTax = async (request: TaxCalculationRequest): Promise<ChatResponse | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await agenticApi.tax.calculate(request);
      toast.success('Tax calculation complete');
      return response;
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || 'Failed to calculate tax';
      setError(errorMsg);
      toast.error(errorMsg);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const compareRegimes = async (income: number, deductions = 0) => {
    setLoading(true);
    setError(null);
    try {
      return await agenticApi.tax.compareRegimes(income, deductions);
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || 'Failed to compare regimes';
      setError(errorMsg);
      toast.error(errorMsg);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const optimize = async () => {
    setLoading(true);
    setError(null);
    try {
      return await agenticApi.tax.optimize();
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || 'Failed to optimize tax';
      setError(errorMsg);
      toast.error(errorMsg);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getDeductions = async () => {
    setLoading(true);
    setError(null);
    try {
      return await agenticApi.tax.getDeductions();
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || 'Failed to get deductions';
      setError(errorMsg);
      toast.error(errorMsg);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getSavingsOpportunities = async () => {
    setLoading(true);
    setError(null);
    try {
      return await agenticApi.tax.getSavingsOpportunities();
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || 'Failed to get tax savings';
      setError(errorMsg);
      toast.error(errorMsg);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    calculateTax,
    compareRegimes,
    optimize,
    getDeductions,
    getSavingsOpportunities,
    loading,
    error,
  };
};

// ==========================================
// COMPREHENSIVE ANALYSIS HOOK
// ==========================================

export const useComprehensiveAnalysis = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState<string>('');

  const runAnalysis = async (): Promise<ComprehensiveAnalysis | null> => {
    setLoading(true);
    setError(null);
    setProgress('Starting comprehensive analysis...');

    try {
      // Show progress updates
      const progressInterval = setInterval(() => {
        const messages = [
          'Analyzing expenses...',
          'Reviewing portfolio...',
          'Calculating taxes...',
          'Synthesizing insights...',
        ];
        setProgress(messages[Math.floor(Math.random() * messages.length)]);
      }, 2000);

      const response = await agenticApi.workflows.comprehensiveAnalysis();

      clearInterval(progressInterval);
      setProgress('Analysis complete!');
      toast.success('Comprehensive analysis complete');

      return response;
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || 'Failed to run analysis';
      setError(errorMsg);
      toast.error(errorMsg);
      return null;
    } finally {
      setLoading(false);
      setTimeout(() => setProgress(''), 1000);
    }
  };

  return {
    runAnalysis,
    loading,
    error,
    progress,
  };
};
