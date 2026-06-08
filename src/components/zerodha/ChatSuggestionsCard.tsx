/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/components/zerodha/ChatSuggestionsCard.tsx
import React from 'react';
import { ChatSuggestions } from '../../api/zerodhaApi';
import { MessageCircle, TrendingUp, PieChart, Lightbulb } from 'lucide-react';

interface Props {
  suggestions: ChatSuggestions;
  onSuggestionClick: (question: string) => void;
}

const ChatSuggestionsCard: React.FC<Props> = ({ suggestions, onSuggestionClick }) => {
  const categories = [
    { 
      key: 'overview', 
      label: 'Portfolio Overview', 
      icon: PieChart, 
      color: 'blue',
      items: suggestions.overview 
    },
    { 
      key: 'analysis', 
      label: 'Deep Analysis', 
      icon: TrendingUp, 
      color: 'green',
      items: suggestions.analysis 
    },
    { 
      key: 'performance', 
      label: 'Performance', 
      icon: TrendingUp, 
      color: 'purple',
      items: suggestions.performance 
    },
    { 
      key: 'recommendations', 
      label: 'Recommendations', 
      icon: Lightbulb, 
      color: 'orange',
      items: suggestions.recommendations 
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; border: string }> = {
      blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-200' },
      green: { bg: 'bg-green-50', text: 'text-green-600', border: 'border-green-200' },
      purple: { bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-200' },
      orange: { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-200' },
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center space-x-2 mb-6">
        <MessageCircle className="w-6 h-6 text-blue-600" />
        <h3 className="text-lg font-semibold text-gray-900">Smart Questions</h3>
      </div>

      <div className="space-y-6">
        {categories.map((category) => {
          const Icon = category.icon;
          const colors = getColorClasses(category.color);

          return (
            <div key={category.key}>
              <div className="flex items-center space-x-2 mb-3">
                <div className={`p-1.5 rounded-lg ${colors.bg}`}>
                  <Icon className={`w-4 h-4 ${colors.text}`} />
                </div>
                <h4 className="text-sm font-semibold text-gray-700">{category.label}</h4>
              </div>

              <div className="space-y-2">
                {category.items.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => onSuggestionClick(question)}
                    className={`w-full text-left px-4 py-3 rounded-lg border ${colors.border} ${colors.bg} hover:shadow-md transition-all group`}
                  >
                    <p className="text-sm text-gray-700 group-hover:text-gray-900">
                      {question}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          );
        })}

        {/* Personalized Suggestions */}
        {suggestions.personalized && suggestions.personalized.length > 0 && (
          <div className="pt-4 border-t border-gray-200">
            <div className="flex items-center space-x-2 mb-3">
              <Lightbulb className="w-5 h-5 text-yellow-600" />
              <h4 className="text-sm font-semibold text-gray-700">Personalized for You</h4>
            </div>
            <div className="space-y-2">
              {suggestions.personalized.map((question, index) => (
                <button
                  key={index}
                  onClick={() => onSuggestionClick(question)}
                  className="w-full text-left px-4 py-3 rounded-lg border border-yellow-200 bg-yellow-50 hover:shadow-md transition-all"
                >
                  <p className="text-sm text-gray-700">{question}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatSuggestionsCard;
