/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/components/categorizedChat/ChatMessage.tsx
/**
 * Chat Message Component with ReactMarkdown + Perplexity-style citations
 */

import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Bot, User, Copy, Check } from 'lucide-react';
import { CategoryChatMessage } from '../../types/categorizedChat.types';
import CitationCard from './CitationCard';
import { formatMessageDate, formatResponseTime, formatTokens } from '../../utils/chatUtils';
import toast from 'react-hot-toast';

interface ChatMessageProps {
  message: CategoryChatMessage;
  isLatest?: boolean;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message, isLatest = false }) => {
  const [copied, setCopied] = useState(false);

  if (!message) return null;

  const content    = message.content || '';
  // ✅ FIXED: Ensure citations is always a valid array — never undefined/null
  const citations  = Array.isArray(message.citations) ? message.citations : [];
  const timestamp  = message.timestamp || new Date().toISOString();
  const metadata   = message.metadata || null;
  const isUser     = message.role === 'user';

  // ✅ DEBUG: Log citations in dev mode to verify data flow
  if (!isUser && process.env.NODE_ENV === 'development') {
    console.log(`📎 [ChatMessage] message_id=${message.message_id} citations_count=${citations.length}`, citations);
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      toast.success('Copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Failed to copy');
    }
  };

  return (
    <div
      className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'} ${
        isLatest ? 'animate-fadeIn' : ''
      }`}
    >
      {/* Avatar — Left (Assistant) */}
      {!isUser && (
        <div className="flex-shrink-0 w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md">
          <Bot className="w-5 h-5 text-white" />
        </div>
      )}

      {/* Bubble */}
      <div className={`max-w-3xl ${isUser ? 'flex flex-col items-end' : ''}`}>
        <div
          className={`
            rounded-2xl px-4 py-3 shadow-sm
            ${isUser
              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white'
              : 'bg-white border border-gray-200 text-gray-900'}
          `}
        >
          {/* ── Message content ── */}
          <div className={`text-sm leading-relaxed prose prose-sm max-w-none ${isUser ? 'prose-invert' : ''}`}>
            {isUser ? (
              <p className="whitespace-pre-wrap">{content}</p>
            ) : (
              <ReactMarkdown
                components={{
                  p:          ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                  ul:         ({ children }) => <ul className="list-disc ml-4 mb-2 space-y-1">{children}</ul>,
                  ol:         ({ children }) => <ol className="list-decimal ml-4 mb-2 space-y-1">{children}</ol>,
                  li:         ({ children }) => <li className="text-sm">{children}</li>,
                  strong:     ({ children }) => <strong className="font-bold text-gray-900">{children}</strong>,
                  em:         ({ children }) => <em className="italic">{children}</em>,
                  code: ({ inline, children }: any) =>
                    inline ? (
                      <code className="px-1.5 py-0.5 bg-gray-100 text-red-600 rounded text-xs font-mono">{children}</code>
                    ) : (
                      <code className="block px-3 py-2 bg-gray-100 rounded text-xs font-mono overflow-x-auto">{children}</code>
                    ),
                  a: ({ href, children }) => (
                    <a href={href} target="_blank" rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 underline">
                      {children}
                    </a>
                  ),
                  h1: ({ children }) => <h1 className="text-xl font-bold mb-2 mt-3 first:mt-0">{children}</h1>,
                  h2: ({ children }) => <h2 className="text-lg font-bold mb-2 mt-3 first:mt-0">{children}</h2>,
                  h3: ({ children }) => <h3 className="text-base font-bold mb-2 mt-2 first:mt-0">{children}</h3>,
                  blockquote: ({ children }) => (
                    <blockquote className="border-l-4 border-blue-500 pl-4 italic text-gray-700 my-2">{children}</blockquote>
                  ),
                  table: ({ children }) => (
                    <div className="overflow-x-auto my-2">
                      <table className="min-w-full border-collapse border border-gray-300 text-sm">{children}</table>
                    </div>
                  ),
                  th: ({ children }) => (
                    <th className="border border-gray-300 px-3 py-2 bg-gray-100 font-semibold text-left">{children}</th>
                  ),
                  td: ({ children }) => <td className="border border-gray-300 px-3 py-2">{children}</td>,
                }}
              >
                {content}
              </ReactMarkdown>
            )}
          </div>

          {/* ── Metadata (assistant only) ── */}
          {/* {!isUser && metadata && (
            <div className="flex items-center gap-3 mt-3 pt-3 border-t border-gray-100 text-xs text-gray-500">
              {metadata.model_used && <><span>Model: {metadata.model_used}</span><span>•</span></>}
              {metadata.tokens_used && <><span>Tokens: {formatTokens(metadata.tokens_used)}</span><span>•</span></>}
              {metadata.response_time_ms && <span>Time: {formatResponseTime(metadata.response_time_ms)}</span>}
            </div>
          )} */}

          {/* ── Timestamp & Copy ── */}
          <div className="flex items-center justify-between gap-2 mt-2">
            <p className={`text-xs ${isUser ? 'text-blue-100' : 'text-gray-400'}`}>
              {formatMessageDate(timestamp)}
            </p>
            <button
              onClick={handleCopy}
              className={`p-1 rounded transition-colors ${
                isUser ? 'hover:bg-white/20 text-blue-100' : 'hover:bg-gray-100 text-gray-400'
              }`}
              title="Copy message"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* ✅ FIXED: CitationCard now takes citations[] array — Perplexity-style pills */}
          {/* Rendered INSIDE the bubble, below metadata */}
          {!isUser && citations.length > 0 && (
            <CitationCard citations={citations} />
          )}
        </div>
      </div>

      {/* Avatar — Right (User) */}
      {isUser && (
        <div className="flex-shrink-0 w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center shadow-md">
          <User className="w-5 h-5 text-gray-600" />
        </div>
      )}
    </div>
  );
};

export default ChatMessage;
