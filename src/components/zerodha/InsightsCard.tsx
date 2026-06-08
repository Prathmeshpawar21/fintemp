/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

import React from 'react';
import { ChatInsights } from '../../api/zerodhaApi';
import { Sparkles, RefreshCw } from 'lucide-react';
import LoadingSpinner from '../ui/LoadingSpinner';
import ReactMarkdown from 'react-markdown';

interface Props {
  insights: ChatInsights | null;
  isLoading: boolean;
  onRefresh: () => void;
}

const InsightsCard: React.FC<Props> = ({ insights, isLoading, onRefresh }) => {
  const formatDate = (dateStr: string): string => {
    const date = new Date(dateStr);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl shadow-sm p-6 border border-purple-200">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-6 h-6 text-purple-600" />
          <h3 className="text-lg font-semibold text-gray-900">AI Insights</h3>
        </div>
        <button
          onClick={onRefresh}
          disabled={isLoading}
          className="p-2 text-purple-600 hover:bg-purple-100 rounded-lg transition-colors disabled:opacity-50"
          title="Refresh insights"
        >
          <RefreshCw className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-12">
          <LoadingSpinner size="lg" />
          <p className="text-sm text-gray-600 mt-4">Generating insights...</p>
        </div>
      ) : insights ? (
        <>
          {/* Insights Content */}
          <div className="bg-white rounded-lg p-4 mb-4">
            <ReactMarkdown className="prose prose-sm max-w-none text-gray-700">
              {insights.insights}
            </ReactMarkdown>
          </div>

          {/* Metadata */}
          <div className="flex items-center justify-between text-xs text-gray-600">
            <span>Generated at {formatDate(insights.generated_at)}</span>
            <span className="flex items-center space-x-1">
              <Sparkles className="w-3 h-3" />
              <span>{insights.tool_calls} analysis tools used</span>
            </span>
          </div>
        </>
      ) : (
        <div className="text-center py-12">
          <Sparkles className="w-12 h-12 text-purple-300 mx-auto mb-4" />
          <p className="text-gray-600 mb-4">No insights generated yet</p>
          <button
            onClick={onRefresh}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Generate Insights
          </button>
        </div>
      )}
    </div>
  );
};

export default InsightsCard;
