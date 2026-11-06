import React, { useState } from 'react';
import { X, Check, Copy, AlertTriangle, ShieldCheck, DollarSign } from 'lucide-react';

interface AdSenseGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdSenseGuideModal: React.FC<AdSenseGuideModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [copiedSnippet, setCopiedSnippet] = useState<string | null>(null);

  if (!isOpen) return null;

  const scriptSnippet = `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossorigin="anonymous"></script>`;

  const adUnitSnippet = `<!-- CS Made Simple - Responsive In-Article Ad Unit -->
<ins class="adsbygoogle"
     style="display:block; text-align:center;"
     data-ad-layout="in-article"
     data-ad-format="fluid"
     data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
     data-ad-slot="1234567890"></ins>
<script>
     (adsbygoogle = window.adsbygoogle || []).push({});
</script>`;

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSnippet(label);
    setTimeout(() => setCopiedSnippet(null), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-amber-50 dark:bg-amber-950/40 text-amber-600 rounded-lg">
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Google AdSense Setup & Monetization Guide
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                How to activate real advertisements once your AdSense account is approved
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="py-5 space-y-6 text-sm text-slate-600 dark:text-slate-300">
          
          {/* Step 1 */}
          <div className="space-y-2">
            <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 text-xs flex items-center justify-center font-bold">1</span>
              Add your Publisher Account ID to <code>index.html</code>
            </h3>
            <p className="text-xs text-slate-500">
              Open <code>/index.html</code> in the project root and uncomment the official Google AdSense loader script in the <code>&lt;head&gt;</code> tag, replacing <code>ca-pub-XXXXXXXXXXXXXXXX</code> with your approved publisher ID:
            </p>
            <div className="relative bg-slate-950 text-slate-200 p-3 rounded-lg font-mono text-xs overflow-x-auto">
              <pre>{scriptSnippet}</pre>
              <button
                onClick={() => copyToClipboard(scriptSnippet, 'script')}
                className="absolute top-2 right-2 px-2 py-1 bg-slate-800 hover:bg-slate-700 text-white rounded text-[11px] flex items-center gap-1"
              >
                {copiedSnippet === 'script' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                {copiedSnippet === 'script' ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          {/* Step 2 */}
          <div className="space-y-2">
            <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 text-xs flex items-center justify-center font-bold">2</span>
              Insert Ad Unit Snippets into Pre-configured Slots
            </h3>
            <p className="text-xs text-slate-500">
              The website has designated, policy-compliant spaces in <code>src/components/AdSenseBlock.tsx</code> (Homepage leaderboard, lesson sidebar, in-article, and footer). Paste your generated ad unit markup inside those slots:
            </p>
            <div className="relative bg-slate-950 text-slate-200 p-3 rounded-lg font-mono text-xs overflow-x-auto">
              <pre>{adUnitSnippet}</pre>
              <button
                onClick={() => copyToClipboard(adUnitSnippet, 'adUnit')}
                className="absolute top-2 right-2 px-2 py-1 bg-slate-800 hover:bg-slate-700 text-white rounded text-[11px] flex items-center gap-1"
              >
                {copiedSnippet === 'adUnit' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                {copiedSnippet === 'adUnit' ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          {/* AdSense Policy Checklist */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
            <h4 className="font-semibold text-xs tracking-wide uppercase text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              AdSense Policy Compliance Guarantees
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>Clear Labelling:</strong> Every ad space is explicitly labeled "ADVERTISEMENT" with clean separation from educational content.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>No Quiz Interference:</strong> Zero ad placements are located next to interactive quiz answer buttons to prevent accidental clicks.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>No Invasive Popups:</strong> No floating full-page interstitial interruptions that compromise user learning.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>Privacy Disclosures:</strong> The Privacy Policy includes mandatory Google AdSense and cookie tracking disclosures.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end pt-4 border-t border-slate-200 dark:border-slate-800">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
          >
            Got it, thanks
          </button>
        </div>

      </div>
    </div>
  );
};
