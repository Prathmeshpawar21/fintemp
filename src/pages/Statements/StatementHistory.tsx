/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  History,
  FileText,
  Trash2,
  Eye,
  Upload,
  Clock,
  Search,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { useStatement } from '../../hooks/useStatement';
import { StatementDocument } from '../../types/statement.types';
import toast from 'react-hot-toast';

const StatementHistory: React.FC = () => {
  const navigate = useNavigate();
  const {
    documents,
    isLoadingDocuments,
    currentInsights,
    isLoadingInsights,
    fetchDocuments,
    loadInsights,
    deleteDocument,
  } = useStatement();

  const [searchQuery, setSearchQuery] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    fetchDocuments();
  }, [fetchDocuments]);

  const filtered = documents.filter((d) =>
    d.filename?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleView = async (doc: StatementDocument) => {
    setSelectedId(doc.analysis_id);
    await loadInsights(doc.analysis_id);
  };

  const handleDelete = async (doc: StatementDocument) => {
    if (!window.confirm(`Delete "${doc.filename}"? This cannot be undone.`)) return;
    setDeletingId(doc.analysis_id);
    try {
      await deleteDocument(doc.analysis_id);
      if (selectedId === doc.analysis_id) setSelectedId(null);
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return iso;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Statement History</h1>
          <p className="text-sm text-slate-500 mt-1">
            View and manage your past statement analyses
          </p>
        </div>
        <button
          onClick={() => navigate('/statements/upload')}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl text-sm font-semibold hover:shadow-lg transition-all"
        >
          <Upload className="h-4 w-4" />
          Upload New
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Left — Document List */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">
          {/* Search */}
          <div className="p-4 border-b border-slate-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search by filename..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-300 transition"
              />
            </div>
          </div>

          {/* List body */}
          <div className="divide-y divide-slate-100 max-h-[540px] overflow-y-auto">
            {isLoadingDocuments ? (
              <div className="flex flex-col items-center justify-center py-16 gap-3 text-slate-400">
                <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
                <p className="text-sm">Loading history...</p>
              </div>
            ) : filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 gap-3 text-slate-400">
                <History className="h-10 w-10 text-slate-300" />
                <p className="text-sm font-medium">
                  {searchQuery ? 'No results found' : 'No statements uploaded yet'}
                </p>
                {!searchQuery && (
                  <button
                    onClick={() => navigate('/statements/upload')}
                    className="text-xs text-purple-600 font-semibold hover:underline"
                  >
                    Upload your first statement →
                  </button>
                )}
              </div>
            ) : (
              filtered.map((doc) => {
                const isSelected = selectedId === doc.analysis_id;
                const isDeleting = deletingId === doc.analysis_id;

                return (
                  <div
                    key={doc.analysis_id}
                    className={`flex items-center gap-3 p-4 hover:bg-slate-50 transition-colors ${
                      isSelected ? 'bg-purple-50 border-l-4 border-l-purple-500' : ''
                    }`}
                  >
                    {/* Icon */}
                    <div className="flex-shrink-0 h-10 w-10 bg-purple-100 rounded-xl flex items-center justify-center">
                      <FileText className="h-5 w-5 text-purple-600" />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-900 truncate">
                        {doc.filename}
                      </p>
                      <div className="flex items-center gap-3 mt-0.5">
                        <span className="text-xs text-slate-400">
                          {formatDate(doc.created_at)}
                        </span>
                        {doc.processing_time_sec && (
                          <span className="flex items-center gap-1 text-xs text-slate-400">
                            <Clock className="h-3 w-3" />
                            {doc.processing_time_sec.toFixed(1)}s
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleView(doc)}
                        disabled={isLoadingInsights && selectedId === doc.analysis_id}
                        className="p-2 rounded-lg hover:bg-purple-100 text-slate-400 hover:text-purple-600 transition-all disabled:opacity-50"
                        title="View Insights"
                      >
                        {isLoadingInsights && selectedId === doc.analysis_id ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                      <button
                        onClick={() => handleDelete(doc)}
                        disabled={isDeleting}
                        className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-all disabled:opacity-50"
                        title="Delete"
                      >
                        {isDeleting ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Trash2 className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer count */}
          {filtered.length > 0 && (
            <div className="px-4 py-3 border-t border-slate-100 text-xs text-slate-400">
              {filtered.length} statement{filtered.length !== 1 ? 's' : ''}
            </div>
          )}
        </div>

        {/* Right — Insights Preview */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">
          {!selectedId && (
            <div className="flex flex-col items-center justify-center h-full min-h-[400px] gap-3 text-slate-400 p-8">
              <Eye className="h-10 w-10 text-slate-300" />
              <p className="text-sm font-medium text-center">
                Select a statement on the left to preview its insights
              </p>
            </div>
          )}

          {selectedId && isLoadingInsights && (
            <div className="flex flex-col items-center justify-center h-full min-h-[400px] gap-3 text-slate-400">
              <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
              <p className="text-sm">Loading insights...</p>
            </div>
          )}

          {selectedId && !isLoadingInsights && currentInsights && (
            <div className="p-6 space-y-4 max-h-[600px] overflow-y-auto">
              {/* Preview header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-purple-600" />
                  <h3 className="font-bold text-slate-900 truncate max-w-[220px]">
                    {currentInsights.filename}
                  </h3>
                </div>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {currentInsights.processing_time_sec?.toFixed(1)}s
                </span>
              </div>

              {/* Markdown insights */}
              <div className="bg-slate-50 rounded-xl p-4 text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">
                {currentInsights.insights}
              </div>
            </div>
          )}

          {selectedId && !isLoadingInsights && !currentInsights && (
            <div className="flex flex-col items-center justify-center h-full min-h-[400px] gap-3 text-slate-400 p-8">
              <AlertCircle className="h-8 w-8 text-amber-400" />
              <p className="text-sm text-center">
                Could not load insights for this statement.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatementHistory;
