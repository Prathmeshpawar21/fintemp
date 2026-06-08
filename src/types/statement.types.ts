/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

export enum DocumentStatus {
  UPLOADING = "uploading",
  PROCESSING = "processing",
  COMPLETED = "completed",
  FAILED = "failed"
}

// ✅ Matches actual backend response exactly
export interface StatementInsights {
  status: string;             // "success"
  analysis_id: string;
  filename: string;
  insights: string;           // raw markdown string from OpenAI
  processing_time_sec: number;
  created_at: string;
}

// History list item — matches /history response
export interface StatementDocument {
  analysis_id: string;
  filename: string;
  processing_time_sec?: number;
  created_at: string;
  status?: string;
}

export interface StatementListResponse {
  analyses: StatementDocument[];
  total?: number;
  limit?: number;
  offset?: number;
}

export interface UploadProgress {
  documentId: string | null;
  filename: string;
  progress: number;
  status: DocumentStatus | "idle" | "uploading";
  error?: string;
}
