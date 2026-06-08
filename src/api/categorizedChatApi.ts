/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/api/categorizedChatApi.ts

/**
 * API Client for Categorized Chat System
 * Handles all backend communication
 */

import api from './api';
import {
  CategoriesResponse,
  SendMessageRequest,
  ConversationsListResponse,
  ConversationHistoryResponse,
  CategoryChatMessage,
} from '../types/categorizedChat.types';

const BASE_PATH = '/categorized-chat';

// ============================================
// Health Check
// ============================================

export const checkHealth = async (): Promise<{ status: string }> => {
  const response = await api.get(`${BASE_PATH}/health`);
  return response.data;
};

// ============================================
// Categories
// ============================================

export const getCategories = async (category?: string): Promise<CategoriesResponse> => {
  const params = category ? { category } : {};
  const response = await api.get(`${BASE_PATH}/categories`, { params });
  return response.data;
};

// ============================================
// Send Message
// ============================================

export const sendMessage = async (
  request: SendMessageRequest
): Promise<CategoryChatMessage> => {
  const response = await api.post<any>(`${BASE_PATH}/message`, request);
  const data = response.data;
  
  console.log('📥 Raw API response:', data);
  
  // ✅ Safe parsing of citations
  let citations = [];
  try {
    if (data.citations && data.citations !== 'null' && data.citations !== '[]') {
      if (typeof data.citations === 'string') {
        citations = JSON.parse(data.citations);
      } else if (Array.isArray(data.citations)) {
        citations = data.citations;
      }
    }
  } catch (e) {
    console.error('❌ Failed to parse citations:', e);
    citations = [];
  }
  
  // ✅ Safe parsing of metadata
  let metadata = null;
  try {
    if (data.metadata && typeof data.metadata === 'object') {
      metadata = data.metadata;
    } else if (data.perplexity_metadata && data.perplexity_metadata !== 'null') {
      metadata = typeof data.perplexity_metadata === 'string'
        ? JSON.parse(data.perplexity_metadata)
        : data.perplexity_metadata;
    }
  } catch (e) {
    console.error('❌ Failed to parse metadata:', e);
  }
  
  // ✅ Construct safe message object
const result: CategoryChatMessage = {
  message_id: data.message_id || `temp-${Date.now()}`,
  conversation_id: data.conversation_id || '',
  role: 'assistant',
  content: data.response || data.content || '',
  category: data.category || 'general',
  subcategory: data.subcategory || null,
  citations: citations,
  metadata: metadata,
  // ✅ ADD THIS — preserve followups from API response
  suggested_followups: Array.isArray(data.suggested_followups)
    ? data.suggested_followups
    : [],
  timestamp: data.timestamp || data.created_at || new Date().toISOString(),
};

  
  console.log('✅ Parsed message:', result);
  
  return result;
};

// ============================================
// Streaming (SSE)
// ============================================

export const createStreamConnection = (
  request: SendMessageRequest,
  onEvent: (event: MessageEvent) => void,
  onError?: (error: Event) => void
): EventSource => {
  const baseURL = import.meta.env.VITE_API_BASE_URL || 'https://finadvisor.allcognix.com/api';
  const token = localStorage.getItem('authToken');
  
  const userStr = localStorage.getItem('user');
  let userId = '';
  if (userStr) {
    try {
      const user = JSON.parse(userStr);
      userId = user.id || user.user_id || user.sub || '';
    } catch (e) {
      console.error('Failed to parse user:', e);
    }
  }
  
  const params = new URLSearchParams({
    message: request.message,
    category: request.category,
    user_id: userId,
    ...(request.subcategory && { subcategory: request.subcategory }),
    ...(request.conversation_id && { conversation_id: request.conversation_id }),
    include_live_data: String(request.include_live_data ?? true),
    search_recency: request.search_recency ?? 'day',
    ...(token && { token }),
  });

  const url = `${baseURL}/categorized-chat/stream?${params.toString()}`;
  console.log('🔗 SSE URL:', url);
  
  const eventSource = new EventSource(url);
  eventSource.onmessage = onEvent;
  if (onError) {
    eventSource.onerror = onError;
  }

  return eventSource;
};

// ============================================
// Conversations
// ============================================

export const getConversations = async (
  limit: number = 20,
  offset: number = 0,
  category?: string
): Promise<ConversationsListResponse> => {
  const params = { limit, offset, ...(category && { category }) };
  const response = await api.get(`${BASE_PATH}/conversations`, { params });
  return response.data;
};

export const getConversationHistory = async (
  conversationId: string,
  limit: number = 50,
  offset: number = 0
): Promise<ConversationHistoryResponse> => {
  const response = await api.get(
    `${BASE_PATH}/conversations/${conversationId}/history`,
    { params: { limit, offset } }
  );
  
  const data = response.data;
  
  if (data.messages && Array.isArray(data.messages)) {
    data.messages = data.messages.map((msg: any) => {
      let citations = [];
      try {
        if (msg.citations && msg.citations !== 'null') {
          citations = typeof msg.citations === 'string' 
            ? JSON.parse(msg.citations) 
            : msg.citations;
        }
      } catch (e) {
        console.error('Failed to parse citations:', msg.message_id, e);
        citations = [];
      }
      
      let metadata = null;
      try {
        if (msg.metadata && typeof msg.metadata === 'object') {
          metadata = msg.metadata;
        } else if (msg.perplexity_metadata && msg.perplexity_metadata !== 'null') {
          metadata = typeof msg.perplexity_metadata === 'string'
            ? JSON.parse(msg.perplexity_metadata)
            : msg.perplexity_metadata;
        }
      } catch (e) {
        console.error('Failed to parse metadata:', msg.message_id, e);
      }
      
      return {
        message_id: msg.message_id,
        conversation_id: msg.conversation_id,
        role: (msg.role?.toLowerCase() || 'user') as 'user' | 'assistant',
        content: msg.response || msg.content || '', // ✅ Handle both field names
        category: msg.category,
        subcategory: msg.subcategory || null,
        citations: citations,
        metadata: metadata,
        timestamp: msg.timestamp || msg.created_at || new Date().toISOString(),
      };
    });
  }
  
  return data;
};

export const deleteConversation = async (conversationId: string): Promise<void> => {
  await api.delete(`${BASE_PATH}/conversations/${conversationId}`);
};

// ============================================
// Export all
// ============================================

const categorizedChatApi = {
  checkHealth,
  getCategories,
  sendMessage,
  createStreamConnection,
  getConversations,
  getConversationHistory,
  deleteConversation,
};

export default categorizedChatApi;
