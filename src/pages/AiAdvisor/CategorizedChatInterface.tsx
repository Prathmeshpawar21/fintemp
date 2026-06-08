/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/pages/AiAdvisor/CategorizedChatInterface.tsx

import React, { useState, useEffect, useRef } from 'react';
import { Menu, AlertCircle, X, Send, Bot } from 'lucide-react';
import { useCategorizedChat } from '../../hooks/useCategorizedChat';
import ConversationSidebar from '../../components/categorizedChat/ConversationSidebar';
import CategorySelector from '../../components/categorizedChat/CategorySelector';
import SubcategorySelector from '../../components/categorizedChat/SubcategorySelector';
import ChatMessage from '../../components/categorizedChat/ChatMessage';
import FollowUpSuggestions from '../../components/categorizedChat/FollowUpSuggestions'; // ✅ NEW
import MessageInput from '../../components/categorizedChat/MessageInput';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

const CategorizedChatInterface: React.FC = () => {
  const {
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
    suggestedFollowups,       // ✅ NEW
    clearFollowups,           // ✅ NEW
    setCurrentConversation,
    selectCategory,
    selectSubcategory,
    sendMessage,
    deleteConversation,
    startNewChat,
    updateSettings,
    clearError,
  } = useCategorizedChat();

  const [inputMessage, setInputMessage] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending, suggestedFollowups]);

  // ✅ UPDATED: accepts optional override for follow-up clicks
  const handleSendMessage = async (messageOverride?: string) => {
    const text = messageOverride ?? inputMessage;
    if (!text.trim() || isSending) return;
    setInputMessage('');
    clearFollowups(); // clear immediately on send
    await sendMessage(text.trim());
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleNewChat = () => {
    startNewChat();
    setInputMessage('');
    setIsSidebarOpen(false);
  };

  const showWelcomeScreen = messages.length === 0 && !currentConversation;

  return (
    <div className="flex h-[calc(100vh-8rem)] bg-gray-50 rounded-xl shadow-sm overflow-hidden border border-gray-200">

      {/* ── Sidebar ── */}
      <ConversationSidebar
        conversations={conversations}
        currentConversation={currentConversation}
        onSelectConversation={setCurrentConversation}
        onDeleteConversation={deleteConversation}
        onNewChat={handleNewChat}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* ── Main Panel ── */}
      <div className="flex-1 flex flex-col min-w-0 bg-white">

        {/* ── Header (only in chat mode) ── */}
        {!showWelcomeScreen && (
          <div className="px-4 py-3 border-b border-gray-100 bg-white shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Menu className="w-5 h-5 text-gray-600" />
              </button>

              <div className="flex-1 flex items-center gap-3 min-w-0">
                <CategorySelector
                  categories={categories}
                  selectedCategory={selectedCategory}
                  onSelectCategory={selectCategory}
                  disabled={isSending}
                  compact
                />
                <div className="flex-1 min-w-0">
                  <h2 className="text-sm font-semibold text-gray-900 truncate">
                    {selectedCategory?.display_name || 'AI Finance Advisor'}
                  </h2>
                  {selectedSubcategory && (
                    <p className="text-xs text-gray-400 truncate">
                      {selectedSubcategory.display_name}
                    </p>
                  )}
                </div>
              </div>

              {selectedCategory && subcategories[selectedCategory.value]?.length > 0 && (
                <SubcategorySelector
                  subcategories={subcategories[selectedCategory.value]}
                  selectedSubcategory={selectedSubcategory}
                  onSelectSubcategory={selectSubcategory}
                  disabled={isSending}
                />
              )}
            </div>
          </div>
        )}

        {/* ── Error Banner ── */}
        {error && (
          <div className="px-4 py-3 bg-red-50 border-b border-red-100">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
              <button
                onClick={clearError}
                className="p-1 text-red-400 hover:text-red-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ── Scrollable Content ── */}
        <div className="flex-1 overflow-y-auto">
          {isLoading && messages.length === 0 ? (

            // Loading state
            <div className="h-full flex items-center justify-center">
              <LoadingSpinner size="lg" />
            </div>

          ) : showWelcomeScreen ? (

            // ── Welcome Screen ──────────────────────────────────────────────
            <div className="h-full flex flex-col items-center justify-center p-6">
              <div className="w-full max-w-2xl space-y-8">

                <div className="text-center space-y-2">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg mb-4">
                    <Bot className="w-8 h-8 text-white" />
                  </div>
                  <h1 className="text-3xl font-bold text-gray-900">
                    What can I help with?
                  </h1>
                  <p className="text-sm text-gray-500">
                    Ask me anything about investments, loans, savings, or budgeting
                  </p>
                </div>

                {/* Inline input */}
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10">
                    <CategorySelector
                      categories={categories}
                      selectedCategory={selectedCategory}
                      onSelectCategory={selectCategory}
                      disabled={isSending}
                      compact
                    />
                  </div>
                  <textarea
                    ref={inputRef}
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyDown={handleKeyPress}
                    placeholder="Ask anything..."
                    disabled={!selectedCategory || isSending}
                    rows={1}
                    className="w-full pl-14 pr-14 py-4 text-sm border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 resize-none bg-white disabled:bg-gray-50 disabled:cursor-not-allowed transition-all shadow-md"
                    style={{ minHeight: '54px', maxHeight: '180px' }}
                  />
                  <button
                    onClick={() => handleSendMessage()}
                    disabled={!inputMessage.trim() || !selectedCategory || isSending}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:bg-gray-200 disabled:cursor-not-allowed transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>

                {selectedCategory && subcategories[selectedCategory.value]?.length > 0 && (
                  <SubcategorySelector
                    subcategories={subcategories[selectedCategory.value]}
                    selectedSubcategory={selectedSubcategory}
                    onSelectSubcategory={selectSubcategory}
                    disabled={isSending}
                  />
                )}

                {/* Quick suggestion chips */}
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide text-center">
                    Try asking
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {[
                      'Best FD rates in India right now',
                      'How to invest ₹10,000 per month in SIP?',
                      'Compare home loan rates SBI vs HDFC',
                      'How to save tax under Section 80C?',
                    ].map((q, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          setInputMessage(q);
                          setTimeout(() => handleSendMessage(q), 50);
                        }}
                        disabled={!selectedCategory || isSending}
                        className="p-3 text-sm text-left text-gray-600 bg-gray-50 hover:bg-blue-50 hover:text-blue-700 border border-gray-200 hover:border-blue-200 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          ) : (

            // ── Chat Messages ───────────────────────────────────────────────
            <div className="p-4 sm:p-6 space-y-5 max-w-4xl mx-auto w-full">

              {messages.map((message, index) => (
                <ChatMessage
                  key={message.message_id}
                  message={message}
                  isLatest={index === messages.length - 1}
                />
              ))}

              {/* ── Typing Indicator ── */}
              {isSending && (
                <div className="flex gap-3 items-start animate-fadeIn">
                  <div className="flex-shrink-0 w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-sm">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                      {/* <span className="text-xs text-gray-400">Generating response...</span> */}
                    </div>
                  </div>
                </div>
              )}

              {/* ✅ NEW: Follow-up suggestions — shown after last response */}
              {!isSending && suggestedFollowups.length > 0 && (
                <div className="ml-12 max-w-2xl">
                  <FollowUpSuggestions
                    suggestions={suggestedFollowups}
                    onSelectSuggestion={(suggestion) => handleSendMessage(suggestion)}
                    disabled={isSending}
                  />
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* ── Input Bar (chat mode only) ── */}
        {!showWelcomeScreen && (
          <div className="px-4 py-3 border-t border-gray-100 bg-white">
            <div className="max-w-4xl mx-auto">
              <MessageInput
                value={inputMessage}
                onChange={setInputMessage}
                onSend={() => handleSendMessage()}
                disabled={!selectedCategory || isSending}
                isSending={isSending}
                placeholder={
                  selectedCategory
                    ? `Ask about ${selectedCategory.display_name.toLowerCase()}...`
                    : 'Select a category to start chatting...'
                }
                settings={settings}
                onSettingsChange={updateSettings}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategorizedChatInterface;
