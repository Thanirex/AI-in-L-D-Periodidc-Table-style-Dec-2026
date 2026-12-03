import React, { useEffect } from 'react';
import {
  X,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { DeploymentCase } from '../types';
import { AI_TYPE_SHAPES, CATEGORY_STYLES } from '../theme';

interface DetailModalProps {
  item: DeploymentCase | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
  currentIndex: number;
  totalFiltered: number;
}

function getHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export const DetailModal: React.FC<DetailModalProps> = ({
  item,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
  currentIndex,
  totalFiltered,
}) => {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasPrev) onPrev();
      if (e.key === 'ArrowRight' && hasNext) onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose, onPrev, onNext, hasPrev, hasNext]);

  if (!item) return null;

  const catStyle = CATEGORY_STYLES[item.category];
  const shape = AI_TYPE_SHAPES[item.ai_type];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-neutral-300 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top category accent strip */}
        <div className={`h-1.5 w-full ${catStyle.headerRule}`} />

        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-neutral-200 p-6">
          <div className="flex items-start gap-4">
            {/* Element Tile Badge */}
            <div
              className={`flex h-20 w-20 shrink-0 flex-col justify-between rounded-lg border p-2.5 ${catStyle.tileBg} ${catStyle.tileBorder}`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-[11px] font-semibold text-neutral-900/75">
                  {item.number}
                </span>
                <span className="text-[10px] text-neutral-900/75">{shape}</span>
              </div>
              <span className="font-mono-code text-3xl font-bold leading-none text-neutral-950">
                {item.symbol}
              </span>
              <span className="truncate text-[9px] font-bold uppercase tracking-wider text-neutral-900/75">
                {catStyle.shortLabel}
              </span>
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${catStyle.badgeBg} ${catStyle.badgeText} ${catStyle.badgeBorder}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${catStyle.dot}`} />
                  {item.category}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-neutral-200 bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-800">
                  <span className="text-[10px]">{shape}</span>
                  {item.ai_type}
                </span>
              </div>

              <h2
                id="modal-title"
                className="mt-2 text-xl font-extrabold tracking-tight text-neutral-950 sm:text-2xl"
              >
                {item.company}
              </h2>
              <p className="mt-0.5 text-sm font-medium text-neutral-600">
                {item.title}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-950 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-5 p-6">
          <div>
            <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Use Case
            </h3>
            <p className="text-sm leading-relaxed text-neutral-800 sm:text-[15px]">
              {item.use_case}
            </p>
          </div>

          <div
            className={`rounded-r-xl border border-neutral-200 border-l-4 p-4 ${catStyle.metricBorder} ${catStyle.metricBg}`}
          >
            <h3 className="mb-1 text-xs font-semibold uppercase tracking-wider text-neutral-600">
              Impact
            </h3>
            <p className="text-sm font-semibold leading-relaxed text-neutral-950 sm:text-[15px]">
              {item.impact_metric}
            </p>
          </div>

          <div className="flex flex-col gap-3 rounded-xl border border-neutral-200 bg-neutral-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Source
              </p>
              <p className="mt-0.5 truncate font-mono-code text-xs text-neutral-700">
                {getHostname(item.source_url)}
              </p>
            </div>
            <a
              href={item.source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-neutral-950 px-4 py-2 text-xs font-semibold text-white transition hover:bg-neutral-800"
            >
              <span>Read Source</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Footer navigation */}
        <div className="flex items-center justify-between border-t border-neutral-200 bg-neutral-50 px-6 py-3">
          <button
            type="button"
            onClick={onPrev}
            disabled={!hasPrev}
            className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-xs font-medium text-neutral-800 transition hover:border-neutral-900 hover:text-neutral-950 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            Prev
          </button>

          <span className="font-mono-code text-xs font-medium text-neutral-500">
            {currentIndex >= 0 ? `${currentIndex + 1} / ${totalFiltered}` : `#${item.number}`}
          </span>

          <button
            type="button"
            onClick={onNext}
            disabled={!hasNext}
            className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-xs font-medium text-neutral-800 transition hover:border-neutral-900 hover:text-neutral-950 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
