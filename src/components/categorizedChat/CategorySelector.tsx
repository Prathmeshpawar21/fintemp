/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/components/categorizedChat/CategorySelector.tsx

import React, { useState, useRef, useEffect } from 'react';
import { Plus, Check } from 'lucide-react';
import { Category } from '../../types/categorizedChat.types';

interface CategorySelectorProps {
  categories: Category[];
  selectedCategory: Category | null;
  onSelectCategory: (category: Category) => void;
  disabled?: boolean;
  compact?: boolean;
}

const CategorySelector: React.FC<CategorySelectorProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  disabled = false,
  compact = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleSelect = (category: Category) => {
    onSelectCategory(category);
    setIsOpen(false);
  };

  if (compact) {
    return (
      <div className="relative" ref={menuRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          disabled={disabled}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
          title="Select category"
        >
          <Plus className="w-5 h-5 text-gray-600" />
        </button>

        {isOpen && (
          <div className="absolute left-0 top-full mt-2 w-72 bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden z-50 animate-slideDown">
            <div className="py-2">
              {categories.map((category) => (
                <button
                  key={category.value}
                  onClick={() => handleSelect(category)}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
                >
                  <span className="text-2xl">{category.icon}</span>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      {category.display_name}
                    </p>
                    <p className="text-xs text-gray-500">{category.description}</p>
                  </div>
                  {selectedCategory?.value === category.value && (
                    <Check className="w-4 h-4 text-blue-600 ml-auto" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={disabled}
        className={`
          w-full flex items-center justify-between gap-3 px-4 py-3 
          bg-white border-2 rounded-xl transition-all
          ${selectedCategory ? 'border-blue-500 shadow-sm' : 'border-gray-200 hover:border-gray-300'}
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:shadow-md'}
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
        `}
      >
        <div className="flex items-center gap-3">
          {selectedCategory ? (
            <>
              <span className="text-2xl">{selectedCategory.icon}</span>
              <div className="text-left">
                <p className="text-sm font-semibold text-gray-900">
                  {selectedCategory.display_name}
                </p>
                <p className="text-xs text-gray-500">{selectedCategory.description}</p>
              </div>
            </>
          ) : (
            <>
              <span className="text-2xl">💬</span>
              <div className="text-left">
                <p className="text-sm font-semibold text-gray-900">Select Category</p>
                <p className="text-xs text-gray-500">Choose a topic to get started</p>
              </div>
            </>
          )}
        </div>
        <Plus className={`w-5 h-5 text-gray-400 transition-transform ${isOpen ? 'rotate-45' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute bottom-full left-0 right-0 mb-2 z-50 bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden animate-slideUp">
          <div className="py-2 max-h-[400px] overflow-y-auto">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => handleSelect(category)}
                className={`
                  w-full flex items-center justify-between gap-3 px-4 py-3
                  transition-colors
                  ${selectedCategory?.value === category.value ? 'bg-blue-50' : 'hover:bg-gray-50'}
                `}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{category.icon}</span>
                  <div className="text-left">
                    <p className="text-sm font-semibold text-gray-900">
                      {category.display_name}
                    </p>
                    <p className="text-xs text-gray-500">{category.description}</p>
                  </div>
                </div>
                {selectedCategory?.value === category.value && (
                  <Check className="w-5 h-5 text-blue-600 flex-shrink-0" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CategorySelector;
