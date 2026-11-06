import React from 'react';
import { Search, ArrowRight, BookOpen, Award, Sparkles, CheckCircle2 } from 'lucide-react';
import { ActiveView } from '../types';

interface HeroProps {
  onNavigate: (view: ActiveView) => void;
  onOpenSearch: () => void;
  onSelectLesson: (id: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onNavigate,
  onOpenSearch,
  onSelectLesson,
}) => {
  return (
    <section className="relative overflow-hidden pt-12 pb-16 lg:pt-16 lg:pb-20 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors">
      
      {/* Subtle background ambient mesh */}
      <div 
        aria-hidden="true" 
        className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-100 via-transparent to-transparent dark:from-blue-900"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          
          {/* Editorial Kicker (Zero-pill discipline: unboxed clean text) */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            <span>Worldwide Free Educational Platform</span>
            <span aria-hidden="true">·</span>
            <span>Founded by Obel William Dak</span>
            <span aria-hidden="true">·</span>
            <span>Zero Subscription Required</span>
          </div>

          {/* Prompt-mandated exact headline with text-wrap: balance */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1] text-balance">
            Master Computer Science, One Concept at a Time.
          </h1>

          {/* Prompt-mandated exact subtitle */}
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto text-balance">
            Learn programming, networking, operating systems, web development, and computer fundamentals through simple explanations, practical examples, and interactive exercises.
          </p>

          {/* Integrated Quick Search Input Trigger */}
          <div className="pt-2 max-w-xl mx-auto">
            <button
              onClick={onOpenSearch}
              className="w-full flex items-center justify-between px-4 py-3.5 text-xs text-slate-400 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl hover:border-blue-400 dark:hover:border-blue-500 transition-all shadow-xs group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Search className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
                <span className="text-slate-500 dark:text-slate-400 font-normal">
                  Find lessons (e.g. OSI Model, Java OOP, CPU Scheduling, Binary)...
                </span>
              </div>
              <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded text-slate-400">
                ⌘K
              </kbd>
            </button>
          </div>

          {/* Prominent buttons: Start Learning, Explore Courses, Take a Quiz, AI Tutor */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <button
              onClick={() => onNavigate('courses')}
              className="px-6 py-3 text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-all shadow-sm hover:shadow flex items-center gap-2"
            >
              <span>Start Learning</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onNavigate('courses')}
              className="px-5 py-3 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl border border-slate-200 dark:border-slate-700 transition-colors"
            >
              Explore Courses
            </button>

            <button
              onClick={() => onNavigate('quizzes')}
              className="px-5 py-3 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl border border-slate-200 dark:border-slate-700 transition-colors flex items-center gap-2"
            >
              <Award className="w-4 h-4 text-amber-500" />
              <span>Take a Quiz</span>
            </button>

            <button
              onClick={() => onNavigate('chat')}
              className="px-5 py-3 text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 hover:bg-blue-100 dark:hover:bg-blue-900/40 rounded-xl border border-blue-200 dark:border-blue-800 transition-colors flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span>Ask AI Tutor</span>
            </button>
          </div>

        </div>

        {/* Claim-to-Proof Adjacency Strip */}
        <div className="mt-12 pt-8 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-xs text-slate-500">
          <div>
            <div className="font-mono text-lg font-bold text-slate-900 dark:text-white tabular-nums">100% Free</div>
            <p className="mt-0.5 text-slate-500">Zero subscriptions or paywalls</p>
          </div>
          <div>
            <div className="font-mono text-lg font-bold text-slate-900 dark:text-white tabular-nums">8 Disciplines</div>
            <p className="mt-0.5 text-slate-500">From low-level CPU to web & security</p>
          </div>
          <div>
            <div className="font-mono text-lg font-bold text-slate-900 dark:text-white tabular-nums">4 Simulators</div>
            <p className="mt-0.5 text-slate-500">OSI, Binary, CPU Scheduling, SQL</p>
          </div>
          <div>
            <div className="font-mono text-lg font-bold text-slate-900 dark:text-white tabular-nums">Private by Default</div>
            <p className="mt-0.5 text-slate-500">Local storage; no personal tracking</p>
          </div>
        </div>

      </div>
    </section>
  );
};
