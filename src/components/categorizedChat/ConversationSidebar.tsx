/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/components/categorizedChat/ConversationSidebar.tsx

import React, { useState } from 'react';
import { 
  Plus, 
  MessageSquare, 
  Trash2, 
  X, 
  DollarSign, 
  TrendingUp, 
  CreditCard, 
  Wallet,
  Briefcase,
  PiggyBank,
  Receipt,
  MessageCircle
} from 'lucide-react';
import { CategoryConversation } from '../../types/categorizedChat.types';
import { formatMessageDate } from '../../utils/chatUtils';

interface ConversationSidebarProps {
  conversations: CategoryConversation[];
  currentConversation: CategoryConversation | null;
  onSelectConversation: (conversation: CategoryConversation) => void;
  onDeleteConversation: (conversationId: string) => void;
  onNewChat: () => void;
  isOpen: boolean;
  onClose: () => void;
}

const getCategoryIconComponent = (category: string) => {
  const iconMap: Record<string, JSX.Element> = {
    general: <MessageCircle className="w-4 h-4" />,
    investment: <TrendingUp className="w-4 h-4" />,
    loans: <CreditCard className="w-4 h-4" />,
    spending: <Wallet className="w-4 h-4" />,
    savings: <PiggyBank className="w-4 h-4" />,
    budget: <Receipt className="w-4 h-4" />,
    business: <Briefcase className="w-4 h-4" />,
  };
  return iconMap[category] || <DollarSign className="w-4 h-4" />;
};

const getCategoryColor = (category: string) => {
  const colorMap: Record<string, string> = {
    general: 'text-gray-600 bg-gray-100',
    investment: 'text-green-600 bg-green-100',
    loans: 'text-blue-600 bg-blue-100',
    spending: 'text-purple-600 bg-purple-100',
    savings: 'text-emerald-600 bg-emerald-100',
    budget: 'text-orange-600 bg-orange-100',
    business: 'text-indigo-600 bg-indigo-100',
  };
  return colorMap[category] || 'text-gray-600 bg-gray-100';
};

const ConversationSidebar: React.FC<ConversationSidebarProps> = ({
  conversations,
  currentConversation,
  onSelectConversation,
  onDeleteConversation,
  onNewChat,
  isOpen,
  onClose,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <div
        className={`
          fixed lg:relative inset-y-0 left-0 z-50 lg:z-0
          w-72 bg-white border-r border-gray-200
          flex flex-col transition-transform duration-300
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="flex flex-col h-full">
          <div className="p-3 border-b border-gray-200">
            <button
              onClick={onNewChat}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-lg transition-all shadow-sm font-medium"
            >
              <Plus className="w-5 h-5" />
              <span>New chat</span>
            </button>

            <button
              onClick={onClose}
              className="lg:hidden absolute top-3 right-3 p-2 hover:bg-gray-100 rounded-lg"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-2 py-2">
            {conversations.length === 0 ? (
              <div className="p-6 text-center">
                <MessageSquare className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p className="text-sm text-gray-600">No conversations yet</p>
                <p className="text-xs text-gray-400 mt-1">Start a new chat</p>
              </div>
            ) : (
              <div className="space-y-1">
                {conversations.map((conv) => (
                  <div
                    key={conv.conversation_id}
                    onMouseEnter={() => setHoveredId(conv.conversation_id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => onSelectConversation(conv)}
                    className={`
                      group relative flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all
                      ${
                        currentConversation?.conversation_id === conv.conversation_id
                          ? 'bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200'
                          : 'hover:bg-gray-50 border border-transparent'
                      }
                    `}
                  >
                    <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${getCategoryColor(conv.category)}`}>
                      {getCategoryIconComponent(conv.category)}
                    </div>

                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-sm font-medium truncate ${
                          currentConversation?.conversation_id === conv.conversation_id
                            ? 'text-blue-900'
                            : 'text-gray-700'
                        }`}
                      >
                        {conv.title || conv.last_message_preview?.slice(0, 40) || 'New conversation'}
                      </p>
                    </div>

                    {(hoveredId === conv.conversation_id || 
                      currentConversation?.conversation_id === conv.conversation_id) && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (confirm('Delete this conversation?')) {
                            onDeleteConversation(conv.conversation_id);
                          }
                        }}
                        className="p-1.5 hover:bg-red-50 rounded transition-colors"
                        title="Delete conversation"
                      >
                        <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-500" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="p-3 border-t border-gray-200 bg-gray-50">
            <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>{conversations.length} conversation{conversations.length !== 1 ? 's' : ''}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ConversationSidebar;
