/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/hooks/useChatStream.ts

/**
 * Hook for handling SSE (Server-Sent Events) streaming
 * Real-time message streaming from backend
 */

import { useState, useCallback, useRef } from 'react';
import categorizedChatApi from '../api/categorizedChatApi';
import {
  SendMessageRequest,
  StreamEvent,
  CategoryChatMessage,
  Citation,
  MessageMetadata,
} from '../types/categorizedChat.types';
import toast from 'react-hot-toast';

interface UseChatStreamReturn {
  streamingMessage: string;
  streamingCitations: Citation[];
  streamingMetadata: MessageMetadata | null;
  suggestedFollowups: string[];
  isStreaming: boolean;
  error: string | null;
  startStream: (request: SendMessageRequest) => void;
  stopStream: () => void;
  clearStream: () => void;
}

export const useChatStream = (): UseChatStreamReturn => {
  // State
  const [streamingMessage, setStreamingMessage] = useState('');
  const [streamingCitations, setStreamingCitations] = useState<Citation[]>([]);
  const [streamingMetadata, setStreamingMetadata] = useState<MessageMetadata | null>(null);
  const [suggestedFollowups, setSuggestedFollowups] = useState<string[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Refs
  const eventSourceRef = useRef<EventSource | null>(null);

  // ============================================
  // Start Stream
  // ============================================
  const startStream = useCallback((request: SendMessageRequest) => {
    // Clear previous stream
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
    }

    setStreamingMessage('');
    setStreamingCitations([]);
    setStreamingMetadata(null);
    setSuggestedFollowups([]);
    setError(null);
    setIsStreaming(true);

    try {
      const eventSource = categorizedChatApi.createStreamConnection(
        request,
        (event: MessageEvent) => {
          try {
            const data: StreamEvent = JSON.parse(event.data);

            switch (data.type) {
              case 'status':
                // Status update (searching, processing, etc.)
                console.log('Status:', data.data);
                break;

              case 'content':
                // Streaming content chunk
                setStreamingMessage(data.data.accumulated || data.data.delta);
                break;

              case 'citations':
                // Citations received
                setStreamingCitations(data.data.citations || []);
                break;

              case 'metadata':
                // Metadata received
                setStreamingMetadata(data.data);
                break;

              case 'followups':
                // Follow-up suggestions
                setSuggestedFollowups(data.data.suggestions || []);
                break;

              case 'done':
                // Stream completed
                setIsStreaming(false);
                eventSourceRef.current?.close();
                break;

              case 'error':
                // Error occurred
                setError(data.data.message || 'Streaming error');
                setIsStreaming(false);
                eventSourceRef.current?.close();
                toast.error(data.data.message || 'Streaming error');
                break;

              default:
                console.warn('Unknown stream event type:', data.type);
            }
          } catch (err) {
            console.error('Error parsing stream event:', err);
          }
        },
        (error: Event) => {
          console.error('EventSource error:', error);
          setError('Connection error');
          setIsStreaming(false);
          toast.error('Connection lost. Please try again.');
        }
      );

      eventSourceRef.current = eventSource;
    } catch (err: any) {
      setError(err.message || 'Failed to start stream');
      setIsStreaming(false);
      toast.error('Failed to start streaming');
    }
  }, []);

  // ============================================
  // Stop Stream
  // ============================================
  const stopStream = useCallback(() => {
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
      eventSourceRef.current = null;
    }
    setIsStreaming(false);
  }, []);

  // ============================================
  // Clear Stream
  // ============================================
  const clearStream = useCallback(() => {
    stopStream();
    setStreamingMessage('');
    setStreamingCitations([]);
    setStreamingMetadata(null);
    setSuggestedFollowups([]);
    setError(null);
  }, [stopStream]);

  return {
    streamingMessage,
    streamingCitations,
    streamingMetadata,
    suggestedFollowups,
    isStreaming,
    error,
    startStream,
    stopStream,
    clearStream,
  };
};

export default useChatStream;
