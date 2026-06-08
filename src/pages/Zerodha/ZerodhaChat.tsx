/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/pages/Zerodha/ZerodhaChat.tsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useZerodha, useZerodhaChat } from '../../hooks/useZerodha';
import ChatInterface from '../../components/zerodha/ChatInterface';
import ChatSuggestionsCard from '../../components/zerodha/ChatSuggestionsCard';
import InsightsCard from '../../components/zerodha/InsightsCard';
import AnalysisTypeSelector from '../../components/zerodha/AnalysisTypeSelector';
import { 
  ArrowLeft, 
  Sparkles, 
  MessageSquare, 
  Brain, 
  Lightbulb,
  Loader2,
  TrendingUp,
  Shield,
  Target,
  PieChart,
  Receipt,
  Info
} from 'lucide-react';
import toast from 'react-hot-toast';

type ViewMode = 'chat' | 'suggestions' | 'insights' | 'analysis';

const ZerodhaChat: React.FC = () => {
  const navigate = useNavigate();
  
  // ✅ FIX: Get loading state from hook
  const { isConnected, loading: connectionLoading } = useZerodha();
  
  const {
    suggestions,
    insights,
    loading,
    sendMessage,
    fetchSuggestions,
    fetchInsights,
    analyzePortfolio,
  } = useZerodhaChat();

  const [viewMode, setViewMode] = useState<ViewMode>('chat');
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);

  // ✅ FIX: Wait for loading before redirecting
  useEffect(() => {
    if (!connectionLoading && !isConnected) {
      navigate('/zerodha/connect');
    }
  }, [connectionLoading, isConnected, navigate]);

  // Fetch suggestions on mount
  useEffect(() => {
    if (isConnected) {
      fetchSuggestions();
    }
  }, [isConnected, fetchSuggestions]);

  const handleSendMessage = async (request: { message: string; conversation_id?: string }) => {
    try {
      const response = await sendMessage(request);
      return response;
    } catch (error: any) {
      toast.error(error.message || 'Failed to send message');
      throw error;
    }
  };

  const handleSuggestionClick = (question: string) => {
    setViewMode('chat');
    setTimeout(() => {
      const input = document.querySelector('input[placeholder="Ask about your portfolio..."]') as HTMLInputElement;
      if (input) {
        input.value = question;
        input.focus();
      }
    }, 100);
  };

  const handleRefreshInsights = async () => {
    try {
      await fetchInsights();
      toast.success('Insights refreshed successfully');
    } catch (error: any) {
      toast.error('Failed to refresh insights');
    }
  };

  const handleAnalyze = async (analysisType: string) => {
    try {
      const result = await analyzePortfolio(analysisType);
      setAnalysisResult(result.analysis);
      toast.success(`${result.analysis_type} analysis complete`);
    } catch (error: any) {
      toast.error('Failed to analyze portfolio');
    }
  };

  // ✅ FIX: Show loading state
  if (connectionLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <Loader2 className="h-12 w-12 text-purple-600 animate-spin mx-auto mb-4" />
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
    { id: 'chat', label: 'Chat', icon: MessageSquare },
    { id: 'suggestions', label: 'Questions', icon: Lightbulb },
    { id: 'insights', label: 'Insights', icon: Sparkles },
    { id: 'analysis', label: 'Analysis', icon: Brain },
  ];

  const capabilities = [
    { icon: TrendingUp, text: 'Portfolio performance analysis', color: 'text-blue-600' },
    { icon: Shield, text: 'Risk assessment & metrics', color: 'text-green-600' },
    { icon: PieChart, text: 'Diversification recommendations', color: 'text-purple-600' },
    { icon: Target, text: 'Benchmark comparisons', color: 'text-orange-600' },
    { icon: Receipt, text: 'Tax optimization strategies', color: 'text-red-600' },
    { icon: Info, text: 'Investment insights & tips', color: 'text-yellow-600' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 sm:gap-4">
              <button
                onClick={() => navigate('/zerodha/dashboard')}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Back to dashboard"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">AI Advisor</h1>
                  <p className="text-xs sm:text-sm text-gray-600 hidden sm:block">Ask me about your investments</p>
                </div>
              </div>
            </div>
          </div>

          {/* View Mode Tabs */}
          <div className="mt-4 sm:mt-6 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {tabs.map((mode) => {
              const Icon = mode.icon;
              return (
                <button
                  key={mode.id}
                  onClick={() => setViewMode(mode.id as ViewMode)}
                  className={`flex items-center gap-2 px-3 sm:px-4 py-2 text-sm font-medium rounded-lg border-b-2 transition-all whitespace-nowrap ${
                    viewMode === mode.id
                      ? 'border-purple-600 text-purple-600 bg-purple-50'
                      : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span>{mode.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Chat View */}
        {viewMode === 'chat' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            {/* Main Chat Interface */}
            <div className="lg:col-span-2">
              <ChatInterface
                onSendMessage={handleSendMessage}
                suggestions={suggestions?.overview.slice(0, 3)}
                isLoading={loading}
              />
            </div>

            {/* Sidebar - Quick Info */}
            <div className="space-y-4 sm:space-y-6">
              {/* Quick Insights Preview */}
              {insights && (
                <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg p-4 border border-purple-200 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-5 h-5 text-purple-600 flex-shrink-0" />
                    <h3 className="font-semibold text-gray-900 text-sm sm:text-base">Latest Insights</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 line-clamp-4">{insights.insights}</p>
                  <button
                    onClick={() => setViewMode('insights')}
                    className="mt-3 text-xs sm:text-sm text-purple-600 hover:text-purple-700 font-medium hover:underline"
                  >
                    View Full Insights →
                  </button>
                </div>
              )}

              {/* Quick Actions */}
              <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200 hover:shadow-md transition-shadow">
                <h3 className="font-semibold text-gray-900 mb-3 sm:mb-4 text-sm sm:text-base">Quick Actions</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setViewMode('suggestions')}
                    className="w-full text-left px-3 sm:px-4 py-2.5 sm:py-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors border border-blue-100"
                  >
                    <p className="text-xs sm:text-sm font-medium text-blue-900">Smart Questions</p>
                    <p className="text-xs text-blue-700 mt-0.5 sm:mt-1">Get suggested queries</p>
                  </button>
                  <button
                    onClick={() => setViewMode('analysis')}
                    className="w-full text-left px-3 sm:px-4 py-2.5 sm:py-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors border border-green-100"
                  >
                    <p className="text-xs sm:text-sm font-medium text-green-900">Run Analysis</p>
                    <p className="text-xs text-green-700 mt-0.5 sm:mt-1">Structured insights</p>
                  </button>
                  <button
                    onClick={handleRefreshInsights}
                    disabled={loading}
                    className="w-full text-left px-3 sm:px-4 py-2.5 sm:py-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed border border-purple-100"
                  >
                    <p className="text-xs sm:text-sm font-medium text-purple-900">Generate Insights</p>
                    <p className="text-xs text-purple-700 mt-0.5 sm:mt-1">AI-powered analysis</p>
                  </button>
                </div>
              </div>

              {/* AI Capabilities */}
              <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200 hover:shadow-md transition-shadow">
                <h3 className="font-semibold text-gray-900 mb-3 text-sm sm:text-base">What I Can Help With</h3>
                <ul className="space-y-2">
                  {capabilities.map((capability, index) => {
                    const Icon = capability.icon;
                    return (
                      <li key={index} className="flex items-start gap-2">
                        <Icon className={`w-4 h-4 flex-shrink-0 mt-0.5 ${capability.color}`} />
                        <span className="text-xs sm:text-sm text-gray-700">{capability.text}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Suggestions View */}
        {viewMode === 'suggestions' && (
          <div className="max-w-4xl mx-auto">
            {suggestions ? (
              <ChatSuggestionsCard
                suggestions={suggestions}
                onSuggestionClick={handleSuggestionClick}
              />
            ) : (
              <div className="bg-white rounded-lg shadow-sm p-8 sm:p-12 text-center border border-gray-200">
                <Lightbulb className="w-12 h-12 sm:w-16 sm:h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600 text-sm sm:text-base">Loading smart questions...</p>
              </div>
            )}
          </div>
        )}

        {/* Insights View */}
        {viewMode === 'insights' && (
          <div className="max-w-4xl mx-auto">
            <InsightsCard
              insights={insights}
              isLoading={loading}
              onRefresh={handleRefreshInsights}
            />
          </div>
        )}

        {/* Structured Analysis View */}
        {viewMode === 'analysis' && (
          <div className="space-y-4 sm:space-y-6">
            <AnalysisTypeSelector onAnalyze={handleAnalyze} />

            {/* Analysis Result */}
            {analysisResult && (
              <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 border border-gray-200 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900">Analysis Results</h3>
                  <button
                    onClick={() => setAnalysisResult(null)}
                    className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                    aria-label="Close analysis"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <div className="prose prose-sm max-w-none">
                  <div className="text-xs sm:text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
                    {analysisResult}
                  </div>
                </div>
              </div>
            )}

            {/* Help Text */}
            {!analysisResult && (
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-blue-900">How to use Structured Analysis</p>
                    <p className="text-xs sm:text-sm text-blue-700 mt-1">
                      Select an analysis type above to get detailed, structured insights about your portfolio.
                      Results will be displayed in an easy-to-read format.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}


            {/* Subtle loading indicator instead of full-screen overlay */}
{loading && (
  <div className="fixed bottom-4 right-4 z-40">
    <div className="flex items-center gap-2 rounded-full bg-white shadow-lg border border-gray-200 px-3 py-2">
      <Loader2 className="h-4 w-4 text-purple-600 animate-spin" />
      <span className="text-xs font-medium text-gray-700">
        Processing...
      </span>
    </div>
  </div>
)}


      </div>
    </div>
  );
};

export default ZerodhaChat;
