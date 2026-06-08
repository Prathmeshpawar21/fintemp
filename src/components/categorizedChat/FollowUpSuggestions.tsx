/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/components/categorizedChat/FollowUpSuggestions.tsx

/**
 * Follow-up Suggestions Component
 * Quick action buttons for suggested questions
 */

import React from 'react';
import { MessageCircle, Sparkles } from 'lucide-react';

interface FollowUpSuggestionsProps {
  suggestions: string[];
  onSelectSuggestion: (suggestion: string) => void;
  disabled?: boolean;
}

const FollowUpSuggestions: React.FC<FollowUpSuggestionsProps> = ({
  suggestions,
  onSelectSuggestion,
  disabled = false,
}) => {
  if (suggestions.length === 0) return null;

  return (
    <div className="space-y-3 animate-fadeIn">
      {/* Header */}
      <div className="flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-blue-600" />
        <p className="text-sm font-semibold text-gray-700">Suggested Follow-ups</p>
      </div>

      {/* Suggestions */}
      <div className="grid grid-cols-1 gap-2">
        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            onClick={() => onSelectSuggestion(suggestion)}
            disabled={disabled}
            className={`
              group p-3 text-left bg-white border border-gray-200 rounded-lg
              transition-all
              ${
                disabled
                  ? 'opacity-50 cursor-not-allowed'
                  : 'hover:border-blue-300 hover:shadow-sm hover:bg-blue-50'
              }
            `}
          >
            <div className="flex items-start gap-3">
              <MessageCircle className="w-4 h-4 text-gray-400 group-hover:text-blue-600 flex-shrink-0 mt-0.5 transition-colors" />
              <p className="text-sm text-gray-700 group-hover:text-gray-900 flex-1">
                {suggestion}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default FollowUpSuggestions;
