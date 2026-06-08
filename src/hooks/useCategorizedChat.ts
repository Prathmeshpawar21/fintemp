/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/hooks/useCategorizedChat.ts
/**
 * Main hook for Categorized Chat functionality
 * Handles messages, conversations, categories and follow-up suggestions
 */

import { useState, useCallback, useEffect } from 'react';
import categorizedChatApi from '../api/categorizedChatApi';
import {
  CategoryChatMessage,
  CategoryConversation,
  Category,
  Subcategory,
  SendMessageRequest,
  CategoriesResponse,
  ChatSettings,
} from '../types/categorizedChat.types';
import toast from 'react-hot-toast';
import { useAuth } from '../contexts/AuthContext';

interface UseCategorizedChatReturn {
  conversations: CategoryConversation[];
  currentConversation: CategoryConversation | null;
  messages: CategoryChatMessage[];
  categories: Category[];
  subcategories: Record<string, Subcategory[]>;
  selectedCategory: Category | null;
  selectedSubcategory: Subcategory | null;
  settings: ChatSettings;
  isLoading: boolean;
  isSending: boolean;
  error: string | null;
  suggestedFollowups: string[];           // ✅ NEW
  clearFollowups: () => void;             // ✅ NEW
  loadCategories: () => Promise<void>;
  loadConversations: (category?: string) => Promise<void>;
  loadConversationHistory: (conversationId: string) => Promise<void>;
  setCurrentConversation: (conversation: CategoryConversation | null) => void;
  selectCategory: (category: Category) => void;
  selectSubcategory: (subcategory: Subcategory | null) => void;
  sendMessage: (message: string) => Promise<void>;
  deleteConversation: (conversationId: string) => Promise<void>;
  startNewChat: () => void;
  updateSettings: (newSettings: Partial<ChatSettings>) => void;
  clearError: () => void;
}

const DEFAULT_SETTINGS: ChatSettings = {
  include_live_data: true,
  search_recency: 'day',
  auto_suggest_followups: true,
};

export const useCategorizedChat = (): UseCategorizedChatReturn => {
  const [conversations, setConversations] = useState<CategoryConversation[]>([]);
  const [currentConversation, setCurrentConversation] = useState<CategoryConversation | null>(null);
  const [messages, setMessages] = useState<CategoryChatMessage[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [subcategories, setSubcategories] = useState<Record<string, Subcategory[]>>({});
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<Subcategory | null>(null);
  const [settings, setSettings] = useState<ChatSettings>(DEFAULT_SETTINGS);
  const [isLoading, setIsLoading] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [suggestedFollowups, setSuggestedFollowups] = useState<string[]>([]); // ✅ NEW
  const { state } = useAuth(); // ✅ GET AUTH STATE
  const hasAiAdvisorAccess = state.unlockedFeatures.includes('ai_advisor'); 

  // ─── Load Categories ────────────────────────────────────────────────────────
  const loadCategories = useCallback(async () => {
    if (!hasAiAdvisorAccess) {
      // Set default category to avoid blocking UI
      setCategories([]);
      return;
    }
    try {
      setIsLoading(true);
      const data: CategoriesResponse = await categorizedChatApi.getCategories();
      setCategories(data.categories);
      setSubcategories(data.subcategories);
      setError(null);
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || 'Failed to load categories';
      setError(errorMsg);
      // toast.error(errorMsg); // Optionally silence for locked users
    } finally {
      setIsLoading(false);
    }
  }, [hasAiAdvisorAccess]);


  // ─── Load Conversations ─────────────────────────────────────────────────────

  const loadConversations = useCallback(async (category?: string) => {
    if (!hasAiAdvisorAccess) {
      setConversations([]);
      return;
    }
    try {
      setIsLoading(true);
      const data = await categorizedChatApi.getConversations(50, 0, category);
      setConversations(data.conversations);
      setError(null);
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || 'Failed to load conversations';
      setError(errorMsg);
      // toast.error(errorMsg);
    } finally {
      setIsLoading(false);
    }
  }, [hasAiAdvisorAccess]);

  // ─── Load Conversation History ──────────────────────────────────────────────

  const loadConversationHistory = useCallback(async (conversationId: string) => {
    if (!hasAiAdvisorAccess) {
      setMessages([]);
      return;
    }
    try {
      setIsLoading(true);
      const data = await categorizedChatApi.getConversationHistory(conversationId, 100);
      setMessages(data.messages);
      setSuggestedFollowups([]);
      setError(null);
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || 'Failed to load conversation';
      setError(errorMsg);
      // toast.error(errorMsg);
    } finally {
      setIsLoading(false);
    }
  }, [hasAiAdvisorAccess]);

  // ─── Select Category / Subcategory ─────────────────────────────────────────

  const selectCategory = useCallback((category: Category) => {
    setSelectedCategory(category);
    setSelectedSubcategory(null);
  }, []);

  const selectSubcategory = useCallback((subcategory: Subcategory | null) => {
    setSelectedSubcategory(subcategory);
  }, []);

  // ─── Send Message ───────────────────────────────────────────────────────────

  const sendMessage = useCallback(
    async (message: string) => {
      if (!hasAiAdvisorAccess) {
        toast.error('AI Advisor is not available on your current plan.');
        return;
      }
      if (!message.trim()) return;
      if (!selectedCategory) {
        toast.error('Please select a category first');
        return;
      }
      // ✅ FIXED: Single block of resets — no duplicates
      setIsSending(true);
      setError(null);
      setSuggestedFollowups([]); // Clear old followups before new message

      const userStr = localStorage.getItem('user');
      let userId = '';

      if (userStr) {
        try {
          const user = JSON.parse(userStr);
          userId = user.id || user.user_id || user.sub || '';
        } catch (e) {
          console.error('Error parsing user:', e);
        }
      }

      if (!userId) {
        toast.error('User not authenticated. Please log in again.');
        setIsSending(false);
        return;
      }

      // Optimistic user message
      const tempUserMessage: CategoryChatMessage = {
        message_id: `temp-${Date.now()}`,
        role: 'user',
        content: message.trim(),
        category: selectedCategory.value,
        subcategory: selectedSubcategory?.value || null,
        citations: [],
        metadata: null,
        suggested_followups: [],
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, tempUserMessage]);

      try {
        const request: SendMessageRequest = {
          message: message.trim(),
          category: selectedCategory.value,
          subcategory: selectedSubcategory?.value,
          conversation_id: currentConversation?.conversation_id,
          user_id: userId,
          include_live_data: settings.include_live_data,
          search_recency: settings.search_recency,
        };

        console.log('📤 Sending request:', request);
        const response = await categorizedChatApi.sendMessage(request);
        console.log('✅ Response received:', response);

        // Remove temp message
        setMessages((prev) =>
          prev.filter((msg) => msg.message_id !== tempUserMessage.message_id)
        );

        // Add assistant message
        const assistantMessage: CategoryChatMessage = {
          ...response,
          category: selectedCategory.value,
          subcategory: selectedSubcategory?.value || null,
        };
        setMessages((prev) => [...prev, assistantMessage]);

        // ✅ FIXED: Set followups AFTER response — response is now in scope
        setSuggestedFollowups(
          Array.isArray(response.suggested_followups) ? response.suggested_followups : []
        );

        // Update conversation if new one was created
        if (
          response.conversation_id &&
          response.conversation_id !== currentConversation?.conversation_id
        ) {
          await loadConversations();
          const newConv = {
            conversation_id: response.conversation_id,
            category: selectedCategory.value,
            subcategory: selectedSubcategory?.value || null,
            message_count: 1,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          };
          setCurrentConversation(newConv as any);
        }
      } catch (err: any) {
        console.error('❌ Error:', err);
        console.error('❌ Error response:', err.response?.data);

        let errorMsg = 'Failed to send message';

        if (err.code === 'ECONNABORTED') {
          errorMsg = 'Request timed out. Please refresh in a few seconds.';
        } else if (err.response?.status === 504) {
          errorMsg = 'Server is taking too long. Please refresh in a few seconds.';
        } else if (err.response?.data?.detail) {
          errorMsg = err.response.data.detail;
        } else if (err.response?.data?.message) {
          errorMsg = err.response.data.message;
        }

        setError(errorMsg);
        toast.error(errorMsg, { duration: 5000 });

        // Mark failed message
        setMessages((prev) =>
          prev.map((msg) =>
            msg.message_id === tempUserMessage.message_id
              ? { ...msg, content: `${msg.content} ⚠️ (failed to send)` }
              : msg
          )
        );

        setTimeout(() => loadConversations(), 3000);
      } finally {
        setIsSending(false);
      }
    },
    [hasAiAdvisorAccess,selectedCategory, selectedSubcategory, currentConversation, settings, loadConversations]
  );

  // ─── Delete Conversation ────────────────────────────────────────────────────

  const deleteConversation = useCallback(
    async (conversationId: string) => {
      if (!hasAiAdvisorAccess) return;
      try {
        await categorizedChatApi.deleteConversation(conversationId);
        setConversations((prev) =>
          prev.filter((c) => c.conversation_id !== conversationId)
        );
        if (currentConversation?.conversation_id === conversationId) {
          setCurrentConversation(null);
          setMessages([]);
          setSuggestedFollowups([]); // ✅ Clear followups on delete
        }
        toast.success('Conversation deleted');
      } catch (err: any) {
        const errorMsg = err.response?.data?.detail || 'Failed to delete conversation';
        setError(errorMsg);
        toast.error(errorMsg);
      }
    },
     [currentConversation, hasAiAdvisorAccess]
  );

  // ─── Start New Chat ─────────────────────────────────────────────────────────

  const startNewChat = useCallback(() => {
    setCurrentConversation(null);
    setMessages([]);
    setSelectedSubcategory(null);
    setSuggestedFollowups([]); // ✅ Clear followups on new chat

    if (!selectedCategory && categories.length > 0) {
      const generalCategory = categories.find((cat) => cat.value === 'general');
      if (generalCategory) {
        setSelectedCategory(generalCategory);
      } else {
        setSelectedCategory(categories[0]);
      }
    }
  }, [categories, selectedCategory]);

  // ─── Clear Followups ────────────────────────────────────────────────────────

  const clearFollowups = useCallback(() => {
    setSuggestedFollowups([]);
  }, []);

  // ─── Settings ───────────────────────────────────────────────────────────────

  const updateSettings = useCallback((newSettings: Partial<ChatSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // ─── Effects ─────────────────────────────────────────────────────────────────

  useEffect(() => {
    loadCategories();
    loadConversations();
  }, [loadCategories, loadConversations]);

  // Auto-select "general" category when categories load
  useEffect(() => {
    if (categories.length > 0 && !selectedCategory && !currentConversation) {
      const generalCategory = categories.find((cat) => cat.value === 'general');
      if (generalCategory) {
        setSelectedCategory(generalCategory);
        console.log('✅ Auto-selected General Finance category');
      } else {
        setSelectedCategory(categories[0]);
        console.log('✅ Auto-selected first category:', categories[0].display_name);
      }
    }
  }, [categories, selectedCategory, currentConversation]);

  // Load history when conversation changes
  useEffect(() => {
    if (currentConversation) {
      loadConversationHistory(currentConversation.conversation_id);

      const cat = categories.find((c) => c.value === currentConversation.category);
      if (cat) {
        setSelectedCategory(cat);
        if (currentConversation.subcategory) {
          const subcat = subcategories[currentConversation.category]?.find(
            (s) => s.value === currentConversation.subcategory
          );
          if (subcat) setSelectedSubcategory(subcat);
        }
      }
    }
  }, [currentConversation, loadConversationHistory, categories, subcategories]);

  // ─── Return ──────────────────────────────────────────────────────────────────

  return {
    conversations,
    currentConversation,
    messages,
    categories,
    subcategories,
    selectedCategory,
    selectedSubcategory,
    settings,
    isLoading,
    isSending,
    error,
    suggestedFollowups,     // ✅ NEW
    clearFollowups,         // ✅ NEW
    loadCategories,
    loadConversations,
    loadConversationHistory,
    setCurrentConversation,
    selectCategory,
    selectSubcategory,
    sendMessage,
    deleteConversation,
    startNewChat,
    updateSettings,
    clearError,
  };
};

export default useCategorizedChat;
