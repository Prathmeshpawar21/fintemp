/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/components/categorizedChat/StreamingMessage.tsx
/**
 * Streaming Message Component
 * Displays real-time streaming content from SSE
 */

import React, { useEffect, useState } from 'react';
import { Bot, Wifi, WifiOff } from 'lucide-react';
import { Citation, MessageMetadata } from '../../types/categorizedChat.types';
import CitationCard from './CitationCard';
import { formatResponseTime, formatTokens } from '../../utils/chatUtils';

interface StreamingMessageProps {
  content: string;
  citations: Citation[];
  metadata: MessageMetadata | null;
  isStreaming: boolean;
  error?: string | null;
}

const StreamingMessage: React.FC<StreamingMessageProps> = ({
  content,
  citations,
  metadata,
  isStreaming,
  error,
}) => {
  const [displayedContent, setDisplayedContent] = useState('');
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    if (content.length > displayedContent.length) {
      const timeout = setTimeout(() => {
        setDisplayedContent(content.slice(0, displayedContent.length + 1));
      }, 10);
      return () => clearTimeout(timeout);
    } else {
      setDisplayedContent(content);
    }
  }, [content, displayedContent]);

  useEffect(() => {
    if (isStreaming) {
      const interval = setInterval(() => {
        setCursorVisible((prev) => !prev);
      }, 500);
      return () => clearInterval(interval);
    } else {
      setCursorVisible(false);
    }
  }, [isStreaming]);

  // Render inline citation superscripts [1][2]
  const renderContent = () => {
    const parts = displayedContent.split(/(\[\d+\])/g);

    return parts.map((part, index) => {
      const match = part.match(/\[(\d+)\]/);
      if (match) {
        const citationNum = parseInt(match[1]);
        const citation = citations?.[citationNum - 1];

        if (citation) {
          return (
            <sup
              key={index}
              className="mx-0.5 px-1.5 py-0.5 text-[10px] font-bold bg-indigo-100 text-indigo-600 rounded cursor-pointer hover:bg-indigo-200 transition-colors"
              onClick={() => window.open(citation.url, '_blank')}
              title={`Source: ${citation.domain || citation.url}`}
            >
              {citationNum}
            </sup>
          );
        }
      }
      return <span key={index}>{part}</span>;
    });
  };

  if (error) {
    return (
      <div className="flex gap-3 animate-fadeIn">
        <div className="flex-shrink-0 w-9 h-9 rounded-full bg-red-100 flex items-center justify-center">
          <WifiOff className="w-5 h-5 text-red-600" />
        </div>
        <div className="bg-red-50 border border-red-200 rounded-2xl px-4 py-3">
          <p className="text-sm text-red-800">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-3 animate-fadeIn">
      {/* Avatar */}
      <div className="flex-shrink-0 w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md">
        <Bot className="w-5 h-5 text-white" />
      </div>

      {/* Message Content */}
      <div className="max-w-3xl">
        <div className="bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">

          {/* Streaming Status */}
          {isStreaming && (
            <div className="flex items-center gap-2 mb-2 text-xs text-blue-600">
              <Wifi className="w-3 h-3 animate-pulse" />
              <span>Streaming...</span>
            </div>
          )}

          {/* Content */}
          <div className="text-sm leading-relaxed whitespace-pre-wrap text-gray-900">
            {renderContent()}
            {isStreaming && cursorVisible && (
              <span className="inline-block w-0.5 h-4 bg-blue-600 ml-0.5 animate-pulse" />
            )}
          </div>

          {/* Metadata */}
          {metadata && (
            <div className="flex items-center gap-3 mt-3 pt-3 border-t border-gray-100 text-xs text-gray-500">
              <span>
                <span className="font-medium">Model:</span> {metadata.model_used}
              </span>
              <span>•</span>
              <span>
                <span className="font-medium">Tokens:</span>{' '}
                {formatTokens(metadata.tokens_used)}
              </span>
              <span>•</span>
              <span>
                <span className="font-medium">Time:</span>{' '}
                {formatResponseTime(metadata.response_time_ms)}
              </span>
            </div>
          )}

          {/* ✅ CHANGED: Perplexity-style source pills — shown after streaming ends */}
          {citations && citations.length > 0 && !isStreaming && (
            <CitationCard citations={citations} />
          )}
        </div>
      </div>
    </div>
  );
};

export default StreamingMessage;
