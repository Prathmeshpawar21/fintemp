/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

import React, { useCallback, useState } from 'react';
import { Upload, FileText, X, AlertCircle, Loader2 } from 'lucide-react';
import { UploadProgress, DocumentStatus } from '../../types/statement.types';

interface Props {
  onUpload: (file: File) => void;
  uploadProgress: UploadProgress;
  onReset: () => void;
}

const UploadZone: React.FC<Props> = ({ onUpload, uploadProgress, onReset }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback((file: File) => {
    if (!file.name.toLowerCase().endsWith('.pdf')) {
      alert('Only PDF files are supported.');
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      alert('File size must be under 20MB.');
      return;
    }
    onUpload(file);
  }, [onUpload]);

  const onDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    e.target.value = '';
  };

  const isBusy =
    uploadProgress.status === 'uploading' ||
    uploadProgress.status === DocumentStatus.PROCESSING;

  const isFailed = uploadProgress.status === DocumentStatus.FAILED;

  // ─── Uploading / Processing state ───────────────────────────────────────────
  if (isBusy) {
    const isProcessing = uploadProgress.status === DocumentStatus.PROCESSING;
    return (
      <div className="border-2 border-blue-200 bg-blue-50/40 rounded-2xl p-10 flex flex-col items-center gap-4">
        <div className="relative">
          <div className="h-16 w-16 bg-blue-100 rounded-2xl flex items-center justify-center">
            <FileText className="h-8 w-8 text-blue-600" />
          </div>
          {/* <div className="absolute -top-1 -right-1">
            <Loader2 className="h-5 w-5 text-blue-600 animate-spin" />
          </div> */}
        </div>

        <div className="text-center">
          <p className="font-semibold text-slate-900">
            {isProcessing ? 'Analyzing Statement...' : 'Uploading...'}
          </p>
          <p className="text-sm text-slate-500 mt-1">{uploadProgress.filename}</p>
        </div>

        {/* Progress bar */}
        <div className="w-full max-w-sm">
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isProcessing
                  ? 'bg-gradient-to-r from-purple-500 to-blue-500 animate-pulse w-full'
                  : 'bg-gradient-to-r from-blue-500 to-cyan-500'
              }`}
              style={{ width: isProcessing ? '100%' : `${uploadProgress.progress}%` }}
            />
          </div>
          <p className="text-xs text-slate-500 text-center mt-2">
            {isProcessing
              ? 'AI is reading your statement...'
              : `${uploadProgress.progress}%`}
          </p>
        </div>

        {isProcessing && (
          <p className="text-xs text-slate-400">This takes ~30–60 seconds</p>
        )}
      </div>
    );
  }

  // ─── Error state ─────────────────────────────────────────────────────────────
  if (isFailed) {
    return (
      <div className="border-2 border-red-200 bg-red-50 rounded-2xl p-10 flex flex-col items-center gap-4">
        <div className="h-16 w-16 bg-red-100 rounded-2xl flex items-center justify-center">
          <AlertCircle className="h-8 w-8 text-red-500" />
        </div>
        <div className="text-center">
          <p className="font-semibold text-red-700">Upload Failed</p>
          <p className="text-sm text-red-500 mt-1">
            {uploadProgress.error || 'Something went wrong. Please try again.'}
          </p>
        </div>
        <button
          onClick={onReset}
          className="flex items-center gap-2 px-5 py-2.5 bg-red-600 text-white rounded-xl text-sm font-semibold hover:bg-red-700 transition-all"
        >
          <X className="h-4 w-4" />
          Try Again
        </button>
      </div>
    );
  }

  // ─── Idle / drop zone ────────────────────────────────────────────────────────
  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={onDrop}
      className={`border-2 border-dashed rounded-2xl p-12 flex flex-col items-center gap-4 transition-all duration-200 cursor-pointer ${
        isDragging
          ? 'border-purple-400 bg-purple-50'
          : 'border-slate-300 bg-slate-50/50 hover:border-purple-300 hover:bg-purple-50/30'
      }`}
      onClick={() => document.getElementById('statement-file-input')?.click()}
    >
      <input
        id="statement-file-input"
        type="file"
        accept=".pdf"
        onChange={onInputChange}
        className="hidden"
      />

      <div className={`h-16 w-16 rounded-2xl flex items-center justify-center transition-all ${
        isDragging ? 'bg-purple-100' : 'bg-slate-100'
      }`}>
        <Upload className={`h-8 w-8 transition-colors ${
          isDragging ? 'text-purple-600' : 'text-slate-400'
        }`} />
      </div>

      <div className="text-center">
        <p className="font-semibold text-slate-900">
          {isDragging ? 'Drop your PDF here' : 'Drop your bank statement here'}
        </p>
        <p className="text-sm text-slate-500 mt-1">
          or <span className="text-purple-600 font-medium">browse files</span>
        </p>
      </div>

      <div className="flex items-center gap-4 text-xs text-slate-400">
        <span className="flex items-center gap-1">
          <FileText className="h-3.5 w-3.5" /> PDF only
        </span>
        <span>•</span>
        <span>Max 20MB</span>
        <span>•</span>
        <span>HDFC, SBI, ICICI supported</span>
      </div>
    </div>
  );
};

export default UploadZone;
