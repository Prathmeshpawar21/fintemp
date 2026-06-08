/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/types/categorizedChat.types.ts
/**
 * TypeScript types for Categorized Chat System
 * Matches backend API responses exactly
 */

export interface Category {
  value: string;
  display_name: string;
  description: string;
  icon: string;
  has_subcategories: boolean;
}

export interface Subcategory {
  value: string;
  display_name: string;
  description: string;
}

export interface CategoriesResponse {
  categories: Category[];
  subcategories: Record<string, Subcategory[]>;
}

export interface Citation {
  url: string;
  title: string | null;
  snippet: string | null;
  domain: string;
  position: number;
}

export interface MessageMetadata {
  model_used: string;
  search_performed: boolean;
  sources_count: number;
  response_time_ms: number;
  tokens_used: number;
}

export interface CategoryChatMessage {
  message_id: string;
  conversation_id?: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  category: string;
  subcategory: string | null;
  citations: Citation[];
  metadata: MessageMetadata | null;
  suggested_followups?: string[];   // ✅ ADD THIS
  timestamp: string;
}

export interface SendMessageRequest {
  message: string;
  category: string;
  subcategory?: string;
  conversation_id?: string;
  user_id?: string;
  include_live_data?: boolean;
  search_recency?: 'day' | 'week' | 'month';
  stream?: boolean;
}

export interface SendMessageResponse {
  success: boolean;
  message_id: string;
  conversation_id: string;
  response: string;
  category: string;
  subcategory: string | null;
  citations: Citation[];
  metadata: MessageMetadata;
  suggested_followups: string[];
  timestamp: string;
}

export interface CategoryConversation {
  conversation_id: string;
  user_id: string;
  title: string | null;
  category: string;
  subcategory: string | null;
  message_count: number;
  created_at: string;
  updated_at: string;
  last_message_preview: string | null;
}

export interface ConversationsListResponse {
  conversations: CategoryConversation[];
  total_count: number;
}

export interface ConversationHistoryResponse {
  conversation_id: string;
  messages: CategoryChatMessage[];
  total_count: number;
  has_more: boolean;
}

export type StreamEventType =
  | 'status'
  | 'content'
  | 'citations'
  | 'metadata'
  | 'followups'
  | 'done'
  | 'error';

export interface StreamEvent {
  type: StreamEventType;
  data: any;
  timestamp: string;
}

export interface StreamStatusData {
  status: string;
  message?: string;
}

export interface StreamContentData {
  delta: string;
  accumulated: string;
}

export interface StreamDoneData {
  success: boolean;
  message_id: string;
  conversation_id: string;
}

export interface ChatState {
  conversations: CategoryConversation[];
  currentConversation: CategoryConversation | null;
  messages: CategoryChatMessage[];
  selectedCategory: Category | null;
  selectedSubcategory: Subcategory | null;
  isTyping: boolean;
  isStreaming: boolean;
  error: string | null;
}

export interface ChatSettings {
  include_live_data: boolean;
  search_recency: 'day' | 'week' | 'month';
  auto_suggest_followups: boolean;
}

export type CategoryValue = 'general' | 'investment' | 'loans' | 'spending';

export interface CategoryConfig {
  value: CategoryValue;
  name: string;
  icon: string;
  color: string;
  description: string;
}
