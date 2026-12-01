'use client';

import React, { useState } from 'react';
import { Share2, Copy, Check, MessageSquarePlus } from 'lucide-react';

export function BlogShareButtons({ title, urlPath }: { title: string; urlPath: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      const fullUrl =
        typeof window !== 'undefined'
          ? `${window.location.origin}${urlPath}`
          : `https://stockmarketmumbai.in${urlPath}`;
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Safe fallback
    }
  };

  const handleNativeShare = async () => {
    const fullUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${urlPath}`
        : `https://stockmarketmumbai.in${urlPath}`;
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title, url: fullUrl });
        return;
      } catch {
        // User cancelled or unsupported
      }
    }
    handleCopy();
  };

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={handleNativeShare}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] hover:bg-slate-100 text-xs font-semibold text-[#0B2545] transition-colors cursor-pointer"
        aria-label="Share article"
      >
        <Share2 className="w-3.5 h-3.5 text-[#16A34A]" aria-hidden="true" />
        <span>Share</span>
      </button>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] hover:bg-slate-100 text-xs font-semibold text-[#0B2545] transition-colors cursor-pointer"
        aria-label="Copy article link"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-[#16A34A]" aria-hidden="true" />
            <span className="text-[#16A34A]">Copied</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
            <span>Copy Link</span>
          </>
        )}
      </button>
    </div>
  );
}

export function OpenLeadEnquiryButton({
  label = 'Enquire Now',
  targetLocation,
  defaultState,
  variant = 'green',
}: {
  label?: string;
  targetLocation?: string;
  defaultState?: string;
  variant?: 'green' | 'navy' | 'white';
}) {
  const handleClick = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('smm:open-lead-modal', {
          detail: {
            targetLocation,
            state: defaultState,
          },
        })
      );
    }
  };

  const styles =
    variant === 'green'
      ? 'bg-[#16A34A] hover:bg-[#15803D] text-white'
      : variant === 'navy'
      ? 'bg-[#0B2545] hover:bg-[#13345E] text-white'
      : 'bg-white hover:bg-slate-100 text-[#0B2545]';

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`btn-smooth touch-target inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold shadow-sm cursor-pointer ${styles}`}
    >
      <MessageSquarePlus className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
