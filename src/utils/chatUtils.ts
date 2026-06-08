/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/utils/chatUtils.ts

/**
 * Utility functions for chat interface
 */

import { CategoryChatMessage, Citation } from '../types/categorizedChat.types';

// ============================================
// Date Formatting
// ============================================

export const formatMessageDate = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString();
};

export const formatFullDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

// ============================================
// Message Grouping
// ============================================

export interface MessageGroup {
  date: string;
  messages: CategoryChatMessage[];
}

export const groupMessagesByDate = (
  messages: CategoryChatMessage[]
): MessageGroup[] => {
  const groups: Record<string, CategoryChatMessage[]> = {};

  messages.forEach((message) => {
    const date = new Date(message.timestamp);
    const dateKey = date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    if (!groups[dateKey]) {
      groups[dateKey] = [];
    }
    groups[dateKey].push(message);
  });

  return Object.entries(groups).map(([date, messages]) => ({
    date,
    messages,
  }));
};

// ============================================
// Citation Helpers
// ============================================

export const formatDomain = (url: string): string => {
  try {
    const domain = new URL(url).hostname;
    return domain.replace('www.', '');
  } catch {
    return url;
  }
};

export const getCitationNumber = (
  citations: Citation[],
  citation: Citation
): number => {
  return citations.findIndex((c) => c.url === citation.url) + 1;
};

// ============================================
// Category Helpers
// ============================================

export const getCategoryIcon = (category: string): string => {
  const icons: Record<string, string> = {
    general: '💰',
    investment: '📈',
    loans: '🏦',
    spending: '💳',
  };
  return icons[category] || '💬';
};

export const getCategoryColor = (category: string): string => {
  const colors: Record<string, string> = {
    general: 'blue',
    investment: 'green',
    loans: 'purple',
    spending: 'orange',
  };
  return colors[category] || 'gray';
};

// ============================================
// Text Processing
// ============================================

export const truncateText = (text: string, maxLength: number = 100): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
};

export const highlightCitations = (content: string): string => {
  // Replace [1][2][3] style citations with styled spans
  return content.replace(/\[(\d+)\]/g, '<sup class="citation">[$1]</sup>');
};

// ============================================
// Response Time Formatting
// ============================================

export const formatResponseTime = (ms: number): string => {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(1)}s`;
};

// ============================================
// Token Formatting
// ============================================

export const formatTokens = (tokens: number): string => {
  if (tokens < 1000) return `${tokens}`;
  return `${(tokens / 1000).toFixed(1)}k`;
};

// ============================================
// Export all
// ============================================

export default {
  formatMessageDate,
  formatFullDate,
  groupMessagesByDate,
  formatDomain,
  getCitationNumber,
  getCategoryIcon,
  getCategoryColor,
  truncateText,
  highlightCitations,
  formatResponseTime,
  formatTokens,
};
