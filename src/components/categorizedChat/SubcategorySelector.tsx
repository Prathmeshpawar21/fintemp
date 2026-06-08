/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/components/categorizedChat/SubcategorySelector.tsx

/**
 * Subcategory Selector Component
 * Horizontal scrollable chips
 */

import React, { useRef, useEffect } from 'react';
import { X } from 'lucide-react';
import { Subcategory } from '../../types/categorizedChat.types';

interface SubcategorySelectorProps {
  subcategories: Subcategory[];
  selectedSubcategory: Subcategory | null;
  onSelectSubcategory: (subcategory: Subcategory | null) => void;
  disabled?: boolean;
}

const SubcategorySelector: React.FC<SubcategorySelectorProps> = ({
  subcategories,
  selectedSubcategory,
  onSelectSubcategory,
  disabled = false,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to selected subcategory
  useEffect(() => {
    if (selectedSubcategory && scrollContainerRef.current) {
      const selectedElement = scrollContainerRef.current.querySelector(
        `[data-value="${selectedSubcategory.value}"]`
      );
      if (selectedElement) {
        selectedElement.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center',
        });
      }
    }
  }, [selectedSubcategory]);

  if (subcategories.length === 0) return null;

  return (
    <div className="relative">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs font-medium text-gray-600">Subcategory (Optional)</p>
        {selectedSubcategory && (
          <button
            onClick={() => onSelectSubcategory(null)}
            disabled={disabled}
            className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
          >
            <X className="w-3 h-3" />
            Clear
          </button>
        )}
      </div>

      {/* Scrollable Chips */}
      <div
        ref={scrollContainerRef}
        className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {subcategories.map((subcategory) => (
          <button
            key={subcategory.value}
            data-value={subcategory.value}
            onClick={() => onSelectSubcategory(subcategory)}
            disabled={disabled}
            className={`
              flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium
              transition-all whitespace-nowrap
              ${
                selectedSubcategory?.value === subcategory.value
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-gray-700 border border-gray-200 hover:border-blue-300 hover:bg-blue-50'
              }
              ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
            `}
            title={subcategory.description}
          >
            {subcategory.display_name}
          </button>
        ))}
      </div>

      {/* Fade Effect */}
      <div className="absolute right-0 top-6 bottom-0 w-8 bg-gradient-to-l from-gray-50 to-transparent pointer-events-none" />
    </div>
  );
};

export default SubcategorySelector;
