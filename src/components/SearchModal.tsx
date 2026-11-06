import React, { useState, useEffect, useRef } from 'react';
import { Search, X, BookOpen, GraduationCap, FileText, ArrowRight, CornerDownLeft } from 'lucide-react';
import { LESSONS, COURSES } from '../data/coursesData';
import { ARTICLES } from '../data/articlesData';
import { EXAM_NOTES } from '../data/examPrepData';
import { ActiveView } from '../types';

interface SearchResultItem {
  id: string;
  type: 'lesson' | 'course' | 'article' | 'exam';
  title: string;
  category: string;
  snippet: string;
  urlAction: () => void;
}

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateLesson: (id: string) => void;
  onNavigateCourse: (id: string) => void;
  onNavigateArticle: (id: string) => void;
  onNavigateExam: (id: string) => void;
  onNavigateChat?: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onNavigateLesson,
  onNavigateCourse,
  onNavigateArticle,
  onNavigateExam,
  onNavigateChat,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setSearchTerm('');
    }
  }, [isOpen]);

  // Global keyboard shortcut Cmd+K or Ctrl+K to open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        // Triggered by parent
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const query = searchTerm.toLowerCase().trim();

  // Search indexing across lessons, courses, articles, exam prep
  const results: SearchResultItem[] = [];

  if (query.length > 0) {
    // 0. AI Tutor match
    if (onNavigateChat && (
      'ai tutor'.includes(query) ||
      'gemini'.includes(query) ||
      'chatbot'.includes(query) ||
      'chat'.includes(query) ||
      'ask'.includes(query) ||
      'assistant'.includes(query)
    )) {
      results.push({
        id: 'ai-tutor-item',
        type: 'course',
        title: 'Gemini AI Computer Science Tutor',
        category: 'Interactive AI',
        snippet: 'Chat with our multi-turn AI tutor powered by Gemini to ask questions, debug code, and drill concepts.',
        urlAction: () => {
          onNavigateChat();
          onClose();
        },
      });
    }

    // 1. Lessons
    LESSONS.forEach((l) => {
      if (
        l.title.toLowerCase().includes(query) ||
        l.summary.toLowerCase().includes(query) ||
        l.categoryId.toLowerCase().includes(query) ||
        l.contentSections.some(s => s.heading.toLowerCase().includes(query) || s.paragraphs.some(p => p.toLowerCase().includes(query)))
      ) {
        results.push({
          id: l.id,
          type: 'lesson',
          title: l.title,
          category: l.categoryId,
          snippet: l.summary,
          urlAction: () => {
            onNavigateLesson(l.id);
            onClose();
          },
        });
      }
    });

    // 2. Courses
    COURSES.forEach((c) => {
      if (
        c.title.toLowerCase().includes(query) ||
        c.shortDescription.toLowerCase().includes(query) ||
        c.categoryId.toLowerCase().includes(query)
      ) {
        results.push({
          id: c.id,
          type: 'course',
          title: c.title,
          category: c.categoryId,
          snippet: c.shortDescription,
          urlAction: () => {
            onNavigateCourse(c.id);
            onClose();
          },
        });
      }
    });

    // 3. Articles
    ARTICLES.forEach((a) => {
      if (
        a.title.toLowerCase().includes(query) ||
        a.summary.toLowerCase().includes(query)
      ) {
        results.push({
          id: a.id,
          type: 'article',
          title: a.title,
          category: a.category,
          snippet: a.summary,
          urlAction: () => {
            onNavigateArticle(a.id);
            onClose();
          },
        });
      }
    });

    // 4. Exam Notes
    EXAM_NOTES.forEach((e) => {
      if (
        e.title.toLowerCase().includes(query) ||
        e.summary.toLowerCase().includes(query) ||
        e.highYieldConcepts.some(c => c.term.toLowerCase().includes(query) || c.definition.toLowerCase().includes(query))
      ) {
        results.push({
          id: e.id,
          type: 'exam',
          title: e.title,
          category: e.category,
          snippet: e.summary,
          urlAction: () => {
            onNavigateExam(e.id);
            onClose();
          },
        });
      }
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div 
        className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-5 h-5 text-slate-400 mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search lessons, algorithms, OSI layers, SQL, CPU scheduling..."
            className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block ml-2 px-1.5 py-0.5 text-[10px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-500 rounded border border-slate-200 dark:border-slate-700">
            ESC
          </kbd>
        </div>

        {/* Results Container */}
        <div className="max-h-[60vh] overflow-y-auto p-3">
          {query.length === 0 ? (
            <div className="py-8 px-4 text-center space-y-3">
              <p className="text-xs text-slate-500">
                Popular topic suggestions to try:
              </p>
              <div className="flex flex-wrap justify-center gap-1.5">
                {[
                  'OSI Model',
                  'Bytecode',
                  'Subnetting',
                  'Round Robin',
                  'Big-O Notation',
                  'SQL Joins',
                  'Normalization',
                  'CIA Triad',
                  'Deadlocks',
                ].map((s) => (
                  <button
                    key={s}
                    onClick={() => setSearchTerm(s)}
                    className="px-2.5 py-1 text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors border border-slate-200 dark:border-slate-700"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                No matching results found for &ldquo;{searchTerm}&rdquo;
              </p>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Try searching for core concepts such as &quot;Java OOP&quot;, &quot;TCP Handshake&quot;, &quot;Virtual Memory&quot;, or &quot;Binary&quot;.
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {results.length} Results Found
              </div>
              {results.map((item) => (
                <button
                  key={`${item.type}-${item.id}`}
                  onClick={item.urlAction}
                  className="w-full text-left p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors flex items-start gap-3 group"
                >
                  <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0 mt-0.5">
                    {item.type === 'lesson' && <BookOpen className="w-4 h-4" />}
                    {item.type === 'course' && <GraduationCap className="w-4 h-4" />}
                    {item.type === 'article' && <FileText className="w-4 h-4" />}
                    {item.type === 'exam' && <GraduationCap className="w-4 h-4 text-purple-500" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-[11px] text-slate-400">
                      <span className="capitalize">{item.type}</span>
                      <span aria-hidden="true">·</span>
                      <span className="capitalize">{item.category}</span>
                    </div>
                    <div className="font-semibold text-xs text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 truncate">
                      {item.title}
                    </div>
                    <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                      {item.snippet}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity self-center shrink-0" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 flex items-center justify-between">
          <span>Search covers all tutorials, articles, courses & exam questions</span>
          <span className="hidden sm:inline">Press Esc to close</span>
        </div>

      </div>
    </div>
  );
};
