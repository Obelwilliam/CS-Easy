import React from 'react';
import { HelpCircle } from 'lucide-react';

export type AdSlotType = 'leaderboard' | 'sidebar' | 'in-article' | 'footer-banner';

interface AdSenseBlockProps {
  slotType: AdSlotType;
  onOpenGuide?: () => void;
  className?: string;
}

export const AdSenseBlock: React.FC<AdSenseBlockProps> = ({
  slotType,
  onOpenGuide,
  className = '',
}) => {
  // Configurable dimensions per slot type
  const config = {
    leaderboard: {
      label: 'Responsive Leaderboard (728x90 / 320x50)',
      dimensions: 'min-h-[90px] sm:min-h-[100px]',
      slotId: 'data-ad-slot="1001-HOMEPAGE-TOP"',
    },
    sidebar: {
      label: 'Sidebar Display Unit (300x250 / 300x600)',
      dimensions: 'min-h-[250px]',
      slotId: 'data-ad-slot="2002-LESSON-SIDEBAR"',
    },
    'in-article': {
      label: 'In-Article Responsive Ad (Fluid / Native)',
      dimensions: 'min-h-[110px]',
      slotId: 'data-ad-slot="3003-IN-ARTICLE-NATIVE"',
    },
    'footer-banner': {
      label: 'Footer Anchor Display (728x90)',
      dimensions: 'min-h-[90px]',
      slotId: 'data-ad-slot="4004-FOOTER-HORIZONTAL"',
    },
  }[slotType];

  return (
    <div
      className={`ad-banner w-full my-6 p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/75 dark:bg-slate-900/60 text-center transition-colors ${config.dimensions} ${className}`}
      aria-label="Advertisement Space"
    >
      <div className="flex items-center justify-between text-[11px] font-medium tracking-wider uppercase text-slate-400 dark:text-slate-500 mb-2">
        <span>ADVERTISEMENT</span>
        {onOpenGuide && (
          <button
            onClick={onOpenGuide}
            className="flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:underline normal-case tracking-normal"
            title="AdSense Setup Guide"
          >
            <HelpCircle className="w-3 h-3" />
            <span>Setup Guide</span>
          </button>
        )}
      </div>

      <div className="flex flex-col items-center justify-center py-2 text-slate-400 dark:text-slate-500">
        <p className="text-xs font-mono">{config.label}</p>
        <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
          Reserved display placement. Add your approved AdSense code to activate live display ads.
        </p>
      </div>
    </div>
  );
};
