/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/components/categorizedChat/WelcomeScreen.tsx

/**
 * Welcome Screen Component
 * Empty state with category cards and suggestions
 */

import React from 'react';
import { Bot, Sparkles, TrendingUp, CreditCard, Home, Lightbulb } from 'lucide-react';
import { Category } from '../../types/categorizedChat.types';

interface WelcomeScreenProps {
  categories: Category[];
  onSelectCategory: (category: Category) => void;
  onSelectSuggestion: (message: string) => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  categories,
  onSelectCategory,
  onSelectSuggestion,
}) => {
  const suggestions = [
    'What is the current inflation rate in India?',
    'Best performing mutual funds in 2026',
    'Compare home loan rates from SBI and HDFC',
    'How to create a monthly budget?',
  ];

  return (
    <div className="h-full flex items-center justify-center p-6">
      <div className="max-w-4xl w-full space-y-8">

        {/* Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => onSelectCategory(category)}
              className="group p-6 bg-white border-2 border-gray-200 rounded-xl hover:border-blue-400 hover:shadow-lg transition-all text-left"
            >
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                  {category.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-blue-600">
                    {category.display_name}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    {category.description}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Quick Suggestions */}
        <div className="space-y-4">
          <div className="flex items-center justify-center gap-2 text-sm font-medium text-gray-600">
            <Lightbulb className="w-4 h-4" />
            <span>Popular Questions</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {suggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => onSelectSuggestion(suggestion)}
                className="p-4 text-sm text-left text-gray-700 bg-white hover:bg-blue-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-all"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        {/* Features */}
        {/* <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
          <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
            <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-gray-900">Real-time Data</p>
              <p className="text-xs text-gray-600">Live market information</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg">
            <TrendingUp className="w-5 h-5 text-green-600 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-gray-900">Expert Analysis</p>
              <p className="text-xs text-gray-600">AI-powered insights</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-purple-50 rounded-lg">
            <CreditCard className="w-5 h-5 text-purple-600 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-gray-900">Personalized</p>
              <p className="text-xs text-gray-600">Tailored recommendations</p>
            </div>
          </div>
        </div> */}
        
      </div>
    </div>
  );
};

export default WelcomeScreen;
