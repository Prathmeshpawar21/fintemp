/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

import { useState, useCallback, useRef } from 'react';
import statementApi from '../api/statementApi';
import {
  StatementInsights,
  StatementDocument,
  UploadProgress,
  DocumentStatus
} from '../types/statement.types';
import toast from 'react-hot-toast';

export const useStatement = () => {
  const [uploadProgress, setUploadProgress] = useState<UploadProgress>({
    documentId: null,
    filename: '',
    progress: 0,
    status: 'idle'
  });
  const [currentInsights, setCurrentInsights] = useState<StatementInsights | null>(null);
  const [documents, setDocuments] = useState<StatementDocument[]>([]);
  const [isLoadingInsights, setIsLoadingInsights] = useState(false);
  const [isLoadingDocuments, setIsLoadingDocuments] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  const uploadStatement = useCallback(async (file: File) => {
    setUploadProgress({ documentId: null, filename: file.name, progress: 0, status: 'uploading' });
    setCurrentInsights(null);

    try {
      const result = await statementApi.uploadStatement(file, (progress) => {
        setUploadProgress((prev) => ({
          ...prev,
          progress,
          status: progress === 100 ? DocumentStatus.PROCESSING : 'uploading'
        }));
      });

      // analysis_id is confirmed field from backend
      const analysisId = result.analysis_id;

      setCurrentInsights(result);
      setUploadProgress({
        documentId: analysisId ?? null,
        filename: file.name,
        progress: 100,
        status: DocumentStatus.COMPLETED
      });

      toast.success('Statement analysis complete!');
      return result;

    } catch (err: any) {
      const message = err?.response?.data?.detail || err?.message || 'Upload failed.';
      setUploadProgress((prev) => ({ ...prev, status: DocumentStatus.FAILED, error: message }));
      toast.error(message);
      throw err;
    }
  }, []);

  const loadInsights = useCallback(async (analysisId: string) => {
    if (!analysisId || analysisId === 'undefined' || analysisId === 'null') {
      console.error('❌ loadInsights called with invalid ID:', analysisId);
      return;
    }
    setIsLoadingInsights(true);
    try {
      const data = await statementApi.getInsights(analysisId);
      setCurrentInsights(data);
    } catch {
      toast.error('Failed to load analysis.');
    } finally {
      setIsLoadingInsights(false);
    }
  }, []);

  const fetchDocuments = useCallback(async (limit = 10, offset = 0) => {
    setIsLoadingDocuments(true);
    try {
      const result = await statementApi.listDocuments(limit, offset);
      const docs = Array.isArray(result)
        ? result
        : result.analyses || (result as any).documents || [];
      setDocuments(docs);
    } catch {
      toast.error('Failed to fetch statement history.');
    } finally {
      setIsLoadingDocuments(false);
    }
  }, []);

  const deleteDocument = useCallback(async (analysisId: string) => {
    try {
      await statementApi.deleteDocument(analysisId);
      setDocuments((prev) => prev.filter((d) => d.analysis_id !== analysisId));
      if (currentInsights?.analysis_id === analysisId) setCurrentInsights(null);
      toast.success('Statement deleted.');
    } catch {
      toast.error('Failed to delete statement.');
    }
  }, [currentInsights]);

  const resetUpload = useCallback(() => {
    abortControllerRef.current?.abort();
    setUploadProgress({ documentId: null, filename: '', progress: 0, status: 'idle' });
    setCurrentInsights(null);
  }, []);

  return {
    uploadProgress,
    currentInsights,
    documents,
    isLoadingInsights,
    isLoadingDocuments,
    uploadStatement,
    loadInsights,
    fetchDocuments,
    deleteDocument,
    resetUpload
  };
};
