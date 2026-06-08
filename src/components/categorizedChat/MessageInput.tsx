/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/components/categorizedChat/MessageInput.tsx

/**
 * Message Input Component
 * Textarea with send button and settings
 */

import React, { useRef, useEffect, useState } from 'react';
import { Send, Loader2, Settings, Zap, ZapOff, Calendar } from 'lucide-react';
import { ChatSettings } from '../../types/categorizedChat.types';

interface MessageInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  disabled?: boolean;
  isSending?: boolean;
  placeholder?: string;
  settings: ChatSettings;
  onSettingsChange: (settings: Partial<ChatSettings>) => void;
}

const MessageInput: React.FC<MessageInputProps> = ({
  value,
  onChange,
  onSend,
  disabled = false,
  isSending = false,
  placeholder = 'Ask me anything about your finances...',
  settings,
  onSettingsChange,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [showSettings, setShowSettings] = useState(false);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [value]);

  // Auto-focus on mount
  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (value.trim() && !disabled && !isSending) {
        onSend();
      }
    }
  };

  const handleSend = () => {
    if (value.trim() && !disabled && !isSending) {
      onSend();
    }
  };

  return (
    <div className="space-y-3">
      {/* Settings Panel */}
      {showSettings && (
        <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl space-y-3">
          <p className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
            Message Settings
          </p>

          {/* Live Data Toggle */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {settings.include_live_data ? (
                <Zap className="w-4 h-4 text-green-600" />
              ) : (
                <ZapOff className="w-4 h-4 text-gray-400" />
              )}
              <div>
                <p className="text-sm font-medium text-gray-900">Live Data</p>
                <p className="text-xs text-gray-500">
                  Search real-time information
                </p>
              </div>
            </div>
            <button
              onClick={() =>
                onSettingsChange({ include_live_data: !settings.include_live_data })
              }
              className={`
                relative w-12 h-6 rounded-full transition-colors
                ${settings.include_live_data ? 'bg-green-600' : 'bg-gray-300'}
              `}
            >
              <div
                className={`
                  absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm
                  transition-transform
                  ${settings.include_live_data ? 'translate-x-6' : 'translate-x-0'}
                `}
              />
            </button>
          </div>

          {/* Search Recency */}
          {settings.include_live_data && (
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-blue-600" />
                <p className="text-sm font-medium text-gray-900">Search Recency</p>
              </div>
              <div className="flex gap-2">
                {(['day', 'week', 'month'] as const).map((recency) => (
                  <button
                    key={recency}
                    onClick={() => onSettingsChange({ search_recency: recency })}
                    className={`
                      flex-1 px-3 py-2 text-xs font-medium rounded-lg
                      transition-all capitalize
                      ${
                        settings.search_recency === recency
                          ? 'bg-blue-600 text-white'
                          : 'bg-white text-gray-700 border border-gray-200 hover:border-blue-300'
                      }
                    `}
                  >
                    {recency}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Input Area */}
      <div className="flex gap-2 items-end">
        {/* Settings Button */}
        <button
          onClick={() => setShowSettings(!showSettings)}
          className={`
            p-3 rounded-xl transition-all flex-shrink-0
            ${
              showSettings
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }
          `}
          title="Message settings"
        >
          <Settings className="w-5 h-5" />
        </button>

        {/* Textarea */}
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={placeholder}
            disabled={disabled || isSending}
            rows={1}
            className={`
              w-full px-4 py-3 pr-12
              bg-white border-2 border-gray-200 rounded-xl
              focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
              resize-none transition-all
              placeholder:text-gray-400
              ${disabled || isSending ? 'opacity-50 cursor-not-allowed' : ''}
            `}
            style={{
              minHeight: '48px',
              maxHeight: '150px',
            }}
          />
        </div>

        {/* Send Button */}
        <button
          onClick={handleSend}
          disabled={!value.trim() || disabled || isSending}
          className={`
            px-6 py-3 rounded-xl font-medium flex items-center gap-2
            transition-all shadow-sm flex-shrink-0
            ${
              value.trim() && !disabled && !isSending
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }
          `}
        >
          {isSending ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span className="hidden sm:inline">Sending...</span>
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              <span className="hidden sm:inline">Send</span>
            </>
          )}
        </button>
      </div>

      {/* Helper Text */}
      {/* <p className="text-xs text-gray-500 text-center">
        Press <kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-[10px]">Enter</kbd> to
        send, <kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-[10px]">Shift + Enter</kbd>{' '}
        for new line
      </p> */}
      
    </div>
  );
};

export default MessageInput;
