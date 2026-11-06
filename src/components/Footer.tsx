import React from 'react';
import { BookOpen, Globe, DollarSign, Heart, ShieldCheck } from 'lucide-react';
import { ActiveView } from '../types';
import { AdSenseBlock } from './AdSenseBlock';

interface FooterProps {
  onNavigate: (view: ActiveView) => void;
  onOpenAdSenseGuide: () => void;
  onOpenDeploymentGuide: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenAdSenseGuide,
  onOpenDeploymentGuide,
}) => {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        
        {/* Footer Ad Placement */}
        <AdSenseBlock slotType="footer-banner" onOpenGuide={onOpenAdSenseGuide} />

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          
          {/* Brand & Purpose */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-600 text-white font-bold flex items-center justify-center text-sm shadow-xs">
                CS
              </div>
              <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                CS Made Simple
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm">
              Computer Science Made Simple for Everyone. Founded and curated by <strong>Obel William Dak</strong>. A free educational platform teaching programming, networking, operating systems, and computer fundamentals through intuitive explanations, practical examples, and interactive AI tutoring.
            </p>
            <div className="pt-1 flex flex-wrap gap-2 text-xs">
              <button
                onClick={onOpenDeploymentGuide}
                className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline font-semibold"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Free Static Hosting Guide</span>
              </button>
              <span className="text-slate-300 dark:text-slate-700">·</span>
              <button
                onClick={onOpenAdSenseGuide}
                className="flex items-center gap-1.5 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              >
                <DollarSign className="w-3.5 h-3.5" />
                <span>AdSense Config</span>
              </button>
            </div>
          </div>

          {/* Curriculum Disciplines */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Curriculum
            </h4>
            <ul className="space-y-2 text-slate-600 dark:text-slate-400">
              <li>
                <button onClick={() => onNavigate('courses')} className="hover:text-blue-600 dark:hover:text-blue-400">
                  Java & OOP Design
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('courses')} className="hover:text-blue-600 dark:hover:text-blue-400">
                  Python Programming
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('courses')} className="hover:text-blue-600 dark:hover:text-blue-400">
                  OSI 7-Layer Networking
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('courses')} className="hover:text-blue-600 dark:hover:text-blue-400">
                  Operating Systems & Paging
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('courses')} className="hover:text-blue-600 dark:hover:text-blue-400">
                  Binary & Von Neumann
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('courses')} className="hover:text-blue-600 dark:hover:text-blue-400">
                  Database Normalization (3NF)
                </button>
              </li>
            </ul>
          </div>

          {/* Practice & Tools */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Interactive & AI Tools
            </h4>
            <ul className="space-y-2 text-slate-600 dark:text-slate-400">
              <li>
                <button onClick={() => onNavigate('chat')} className="hover:text-blue-600 dark:hover:text-blue-400 text-blue-600 dark:text-blue-400 font-semibold flex items-center gap-1">
                  <span>AI CS Tutor (Gemini)</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('tools')} className="hover:text-blue-600 dark:hover:text-blue-400">
                  Binary & Hex Bit Converter
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('tools')} className="hover:text-blue-600 dark:hover:text-blue-400">
                  OSI Protocol Stack Explorer
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('tools')} className="hover:text-blue-600 dark:hover:text-blue-400">
                  CPU Scheduling Simulator
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('tools')} className="hover:text-blue-600 dark:hover:text-blue-400">
                  SQL Query Sandbox
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('quizzes')} className="hover:text-blue-600 dark:hover:text-blue-400">
                  Interactive Knowledge Quizzes
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('exam-prep')} className="hover:text-blue-600 dark:hover:text-blue-400">
                  University Exam Model Answers
                </button>
              </li>
            </ul>
          </div>

          {/* Legal & About */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Platform & Legal
            </h4>
            <ul className="space-y-2 text-slate-600 dark:text-slate-400">
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-blue-600 dark:hover:text-blue-400">
                  About Us (Founder: Obel William Dak)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-blue-600 dark:hover:text-blue-400">
                  Contact & Feedback
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('privacy')} className="hover:text-blue-600 dark:hover:text-blue-400">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('terms')} className="hover:text-blue-600 dark:hover:text-blue-400">
                  Terms and Conditions
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('disclaimer')} className="hover:text-blue-600 dark:hover:text-blue-400">
                  Educational Disclaimer
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('dashboard')} className="hover:text-blue-600 dark:hover:text-blue-400">
                  Student Dashboard
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} CS Made Simple. Founded and curated by Obel William Dak. All rights reserved.
          </p>
          <p className="text-[11px] text-slate-400">
            Independent education platform · Built for zero budget static hosting
          </p>
        </div>

      </div>
    </footer>
  );
};
