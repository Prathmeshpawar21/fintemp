/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

import api from './api';
import { StatementInsights, StatementListResponse } from '../types/statement.types';

const BASE = '/statement/document-insights';

const statementApi = {
  uploadStatement: async (
    file: File,
    onUploadProgress?: (progress: number) => void
  ): Promise<StatementInsights> => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await api.post<StatementInsights>(
      `${BASE}/upload`,
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 180000,
        onUploadProgress: (e) => {
          if (e.total && onUploadProgress) {
            onUploadProgress(Math.round((e.loaded * 100) / e.total));
          }
        }
      }
    );
    return response.data;
  },

  listDocuments: async (limit = 10, offset = 0): Promise<StatementListResponse> => {
    const response = await api.get<StatementListResponse>(
      `${BASE}/history`,
      { params: { limit, offset } }
    );
    return response.data;
  },

  getInsights: async (analysisId: string): Promise<StatementInsights> => {
    const response = await api.get<StatementInsights>(`${BASE}/history/${analysisId}`);
    return response.data;
  },

  deleteDocument: async (analysisId: string): Promise<void> => {
    await api.delete(`${BASE}/history/${analysisId}`);
  },
};

export default statementApi;
