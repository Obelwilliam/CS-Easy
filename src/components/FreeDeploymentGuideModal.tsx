import React, { useState } from 'react';
import { X, Globe, GitBranch, Cloud, Terminal, Check, Copy, ExternalLink } from 'lucide-react';

interface FreeDeploymentGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FreeDeploymentGuideModal: React.FC<FreeDeploymentGuideModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'cloudflare' | 'github'>('cloudflare');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  if (!isOpen) return null;

  const copy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-blue-50 dark:bg-blue-950/40 text-blue-600 rounded-lg">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                100% Free Static Hosting & Deployment Guide
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Deploy CS Made Simple worldwide with zero monthly costs ($0 forever)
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

        {/* Tab selection */}
        <div className="flex items-center gap-2 mt-4 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-lg w-fit">
          <button
            onClick={() => setActiveTab('cloudflare')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
              activeTab === 'cloudflare'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Option 1: Cloudflare Pages (Recommended - Fastest)
          </button>
          <button
            onClick={() => setActiveTab('github')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
              activeTab === 'github'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Option 2: GitHub Pages
          </button>
        </div>

        {/* Instructions */}
        <div className="py-5 space-y-6 text-sm text-slate-600 dark:text-slate-300">
          
          {activeTab === 'cloudflare' ? (
            <div className="space-y-4">
              <div className="p-3 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/50 rounded-lg text-xs text-blue-900 dark:text-blue-300">
                <strong>Why Cloudflare Pages?</strong> Unlimited bandwidth, global anycast CDN, free automatic SSL certificates, custom domain support, and lightning-fast loading worldwide.
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 text-xs flex items-center justify-center font-bold">1</span>
                  Build the production static files
                </h3>
                <div className="relative bg-slate-950 text-slate-200 p-3 rounded-lg font-mono text-xs">
                  <code>npm run build</code>
                  <button
                    onClick={() => copy('npm run build', 'c1')}
                    className="absolute top-2 right-2 text-xs text-slate-400 hover:text-white"
                  >
                    {copiedCode === 'c1' ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <p className="text-xs text-slate-500">
                  This compiles the entire app into a standalone, optimized <code>dist/</code> directory containing <code>index.html</code>, minified CSS/JS, <code>sitemap.xml</code>, and <code>robots.txt</code>.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 text-xs flex items-center justify-center font-bold">2</span>
                  Deploy to Cloudflare Pages (Direct Drag & Drop or Git)
                </h3>
                <ol className="list-decimal list-inside text-xs space-y-1.5 pl-1 text-slate-600 dark:text-slate-300">
                  <li>Log in to your free account at <strong>dash.cloudflare.com</strong>.</li>
                  <li>Click <strong>Workers & Pages</strong> &gt; <strong>Create Application</strong> &gt; <strong>Pages</strong>.</li>
                  <li>Select <strong>Upload Assets</strong> and drag your <code>dist</code> folder, or connect your GitHub repository.</li>
                  <li>If connecting GitHub: set Build command to <code>npm run build</code> and Build output directory to <code>dist</code>.</li>
                  <li>Click <strong>Deploy</strong>. Your site is live worldwide in under 60 seconds!</li>
                </ol>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs text-slate-700 dark:text-slate-300">
                <strong>GitHub Pages:</strong> Host directly from your public or private GitHub repository without setting up extra cloud accounts.
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 text-xs flex items-center justify-center font-bold">1</span>
                  Push project to GitHub
                </h3>
                <div className="relative bg-slate-950 text-slate-200 p-3 rounded-lg font-mono text-xs">
                  <pre>{`git init\ngit add .\ngit commit -m "Initial release of CS Made Simple"\ngit branch -M main\ngit remote add origin https://github.com/YOUR_USERNAME/cs-made-simple.git\ngit push -u origin main`}</pre>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 text-xs flex items-center justify-center font-bold">2</span>
                  Enable GitHub Pages via Actions
                </h3>
                <ol className="list-decimal list-inside text-xs space-y-1.5 pl-1 text-slate-600 dark:text-slate-300">
                  <li>Go to your repository on <strong>github.com</strong> &gt; <strong>Settings</strong> &gt; <strong>Pages</strong>.</li>
                  <li>Under <strong>Source</strong>, select <strong>GitHub Actions</strong>.</li>
                  <li>Choose the "Static HTML" or "Node.js with Vite" workflow preset and click commit.</li>
                  <li>Every time you push code to GitHub, your educational website updates automatically!</li>
                </ol>
              </div>
            </div>
          )}

          {/* Verification Checklist */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <h4 className="font-semibold text-xs tracking-wide uppercase text-slate-900 dark:text-white mb-2">
              Pre-Launch Verification Checklist
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span><code>robots.txt</code> present in root</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span><code>sitemap.xml</code> present in root</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span>Zero external database fees ($0 total)</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span>Fully responsive on phones & tablets</span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="flex justify-end pt-4 border-t border-slate-200 dark:border-slate-800">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
          >
            Close Guide
          </button>
        </div>

      </div>
    </div>
  );
};
