/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { History, FileBarChart2 } from 'lucide-react';
import { useStatement } from '../../hooks/useStatement';
import UploadZone from '../../components/statements/UploadZone';
import InsightsSummaryCard from '../../components/statements/InsightsSummaryCard';
import SpendingChart from '../../components/statements/SpendingChart';
import AIInsightsPanel from '../../components/statements/AIInsightsPanel';
import { DocumentStatus } from '../../types/statement.types';

const StatementUpload: React.FC = () => {
  const navigate = useNavigate();
  const { uploadProgress, currentInsights, uploadStatement, resetUpload } = useStatement();

  const isCompleted = uploadProgress.status === DocumentStatus.COMPLETED;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Statement Analysis</h1>
          <p className="text-sm text-slate-500 mt-1">
            Upload your bank statement for AI-powered financial insights
          </p>
        </div>
        {/* <button
          onClick={() => navigate('/statements/history')}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-all shadow-sm"
        >
          <History className="h-4 w-4" />
          View History
        </button> */}
      </div>

      {/* Upload Zone — hidden once completed */}
      {!isCompleted && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-5">
            <div className="p-2 bg-purple-100 rounded-lg">
              <FileBarChart2 className="h-5 w-5 text-purple-600" />
            </div>
            <h2 className="text-lg font-semibold text-slate-900">Upload Statement</h2>
          </div>
          <UploadZone
            onUpload={uploadStatement}
            uploadProgress={uploadProgress}
            onReset={resetUpload}
          />
        </div>
      )}

      {/* Results */}
      {isCompleted && currentInsights && (
        <div className="space-y-6">
          <div className="flex justify-end">
            <button
              onClick={resetUpload}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition-all"
            >
              ↑ Upload Another Statement
            </button>
          </div>
          <InsightsSummaryCard insights={currentInsights} />
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <SpendingChart insights={currentInsights} />
            <AIInsightsPanel insights={currentInsights} />
          </div>
        </div>
      )}

      {/* Edge case: completed but insights missing */}
      {isCompleted && !currentInsights && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 text-center">
          <p className="text-amber-700 font-medium">
            Analysis complete but no data received. Please try again.
          </p>
          <button
            onClick={resetUpload}
            className="mt-3 px-4 py-2 bg-amber-600 text-white rounded-lg text-sm font-medium hover:bg-amber-700"
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  );
};

export default StatementUpload;
