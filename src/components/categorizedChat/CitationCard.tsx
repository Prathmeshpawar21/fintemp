/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/components/categorizedChat/CitationCard.tsx
/**
 * Citation Sources Component — Perplexity-style source pills
 * Accepts full citations[] array and renders expandable pill row
 */

import React, { useState } from 'react';
import { Globe, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import { Citation } from '../../types/categorizedChat.types';

interface CitationCardProps {
  citations: Citation[];
}

// ─── Helpers ────────────────────────────────────────────────────────────────

const getDomain = (url: string, domain?: string | null): string => {
  if (domain) return domain.replace('www.', '');
  try {
    return new URL(url).hostname.replace('www.', '');
  } catch {
    return url;
  }
};

const getFavicon = (domain: string): string =>
  `https://www.google.com/s2/favicons?domain=${domain}&sz=16`;

// ─── Single Pill ─────────────────────────────────────────────────────────────

const SourcePill: React.FC<{ citation: Citation; index: number }> = ({
  citation,
  index,
}) => {
  const domain = getDomain(citation.url, citation.domain);

  return (
    <a
      href={citation.url}
      target="_blank"
      rel="noopener noreferrer"
      title={citation.title || domain}
      className="
        group flex items-center gap-1.5
        px-2.5 py-1.5 max-w-[175px]
        bg-gray-50 hover:bg-indigo-50
        border border-gray-200 hover:border-indigo-300
        rounded-full no-underline
        transition-all duration-150 cursor-pointer
      "
    >
      {/* Number badge */}
      <span className="
        flex-shrink-0 w-[18px] h-[18px]
        flex items-center justify-center
        text-[9px] font-bold
        bg-indigo-100 text-indigo-600 rounded-full
      ">
        {citation.position || index + 1}
      </span>

      {/* Favicon */}
      <img
        src={getFavicon(domain)}
        alt=""
        width={12}
        height={12}
        className="flex-shrink-0 rounded-sm"
        onError={(e) => ((e.target as HTMLImageElement).style.display = 'none')}
      />

      {/* Domain */}
      <span className="
        text-[11px] font-semibold text-gray-700
        group-hover:text-indigo-700
        truncate flex-1 min-w-0 transition-colors
      ">
        {domain}
      </span>

      {/* External icon */}
      <ExternalLink
        size={9}
        className="flex-shrink-0 text-gray-300 group-hover:text-indigo-400 transition-colors"
      />
    </a>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────

const SHOW_LIMIT = 4;

const CitationCard: React.FC<CitationCardProps> = ({ citations }) => {
  const [expanded, setExpanded] = useState(false);

  // ✅ Guard: don't render if empty
  if (!citations || citations.length === 0) return null;

  const hasMore = citations.length > SHOW_LIMIT;
  const visible = expanded ? citations : citations.slice(0, SHOW_LIMIT);

  return (
    <div className="mt-3 pt-3 border-t border-gray-100">

      {/* Header */}
      <div className="flex items-center gap-1.5 mb-2">
        <Globe size={11} className="text-gray-400" />
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
          Sources · {citations.length}
        </span>
      </div>

      {/* Pills */}
      <div className="flex flex-wrap gap-1.5">
        {visible.map((citation, index) => (
          <SourcePill
            key={`${citation.url}-${index}`}
            citation={citation}
            index={index}
          />
        ))}
      </div>

      {/* Expand / Collapse */}
      {hasMore && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="
            flex items-center gap-1 mt-2
            text-[11px] font-medium
            text-indigo-500 hover:text-indigo-700
            bg-transparent border-none cursor-pointer
            transition-colors
          "
        >
          {expanded ? (
            <><ChevronUp size={12} /> Show less</>
          ) : (
            <><ChevronDown size={12} /> {citations.length - SHOW_LIMIT} more sources</>
          )}
        </button>
      )}
    </div>
  );
};

export default CitationCard;
