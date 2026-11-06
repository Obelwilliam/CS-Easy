import React, { useState, useEffect } from 'react';
import { 
  Bookmark, 
  CheckCircle2, 
  Printer, 
  Share2, 
  ArrowLeft, 
  ArrowRight, 
  Copy, 
  Check, 
  HelpCircle, 
  Lightbulb, 
  AlertCircle, 
  Clock, 
  BookOpen,
  Sparkles
} from 'lucide-react';
import { Lesson, Course } from '../types';
import { COURSES, LESSONS } from '../data/coursesData';
import { 
  toggleLessonBookmark, 
  toggleLessonCompleted, 
  recordLessonVisit, 
  getStoredProgress 
} from '../utils/storage';
import { AdSenseBlock } from './AdSenseBlock';
import { InteractiveTools } from './InteractiveTools';

interface LessonReaderProps {
  lessonId: string;
  onNavigateLesson: (newLessonId: string) => void;
  onBackToCourse: (courseId: string) => void;
  onOpenAdSenseGuide: () => void;
  onOpenChat?: (context?: string) => void;
}

export const LessonReader: React.FC<LessonReaderProps> = ({
  lessonId,
  onNavigateLesson,
  onBackToCourse,
  onOpenAdSenseGuide,
  onOpenChat,
}) => {
  const lesson = LESSONS.find((l) => l.id === lessonId) || LESSONS[0];
  const course = COURSES.find((c) => c.id === lesson.courseId) || COURSES[0];

  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);
  const [shareToast, setShareToast] = useState<boolean>(false);
  const [revealedSolutions, setRevealedSolutions] = useState<Record<number, boolean>>({});
  const [readingProgress, setReadingProgress] = useState<number>(0);

  // Sync state with storage
  useEffect(() => {
    recordLessonVisit(lesson.id);
    const progress = getStoredProgress();
    setIsBookmarked(progress.bookmarkedLessons.includes(lesson.id));
    setIsCompleted(progress.completedLessons.includes(lesson.id));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [lesson.id]);

  // Reading progress tracker on scroll
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const current = (window.scrollY / totalHeight) * 100;
        setReadingProgress(Math.min(100, Math.max(0, current)));
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleBookmark = () => {
    const next = toggleLessonBookmark(lesson.id);
    setIsBookmarked(next);
  };

  const handleToggleCompleted = () => {
    const next = toggleLessonCompleted(lesson.id);
    setIsCompleted(next);
  };

  const copyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2500);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setShareToast(true);
    setTimeout(() => setShareToast(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  // Find previous and next lesson in course order
  const currentIndex = LESSONS.findIndex((l) => l.id === lesson.id);
  const prevLesson = currentIndex > 0 ? LESSONS[currentIndex - 1] : null;
  const nextLesson = currentIndex < LESSONS.length - 1 ? LESSONS[currentIndex + 1] : null;

  const toggleSolution = (idx: number) => {
    setRevealedSolutions((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-16">
      
      {/* Top sticky Reading Progress Indicator */}
      <div className="fixed top-16 left-0 right-0 z-30 h-1 bg-slate-200 dark:bg-slate-800 no-print">
        <div
          className="h-full bg-blue-600 transition-all duration-150"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Breadcrumb Navigation (Strict zero-pill discipline) */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 mb-6 no-print">
          <button
            onClick={() => onBackToCourse(course.id)}
            className="hover:text-blue-600 dark:hover:text-blue-400"
          >
            Courses
          </button>
          <span aria-hidden="true">/</span>
          <button
            onClick={() => onBackToCourse(course.id)}
            className="hover:text-blue-600 dark:hover:text-blue-400 truncate max-w-xs"
          >
            {course.title}
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-slate-900 dark:text-white font-medium truncate">
            {lesson.title}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Article Content (Print-readable) */}
          <main className="lg:col-span-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-10 shadow-xs print-readable space-y-8">
            
            {/* Lesson Header */}
            <div className="space-y-4 pb-6 border-b border-slate-100 dark:border-slate-800">
              
              {/* Unboxed Metadata with · separator */}
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-blue-600 dark:text-blue-400 capitalize">
                  {lesson.categoryId}
                </span>
                <span aria-hidden="true">·</span>
                <span>{lesson.difficulty} Level</span>
                <span aria-hidden="true">·</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {lesson.readTimeMinutes} min read
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {lesson.title}
              </h1>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {lesson.summary}
              </p>

              {/* Action Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-800 no-print">
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleToggleCompleted}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      isCompleted
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
                  </button>

                  <button
                    onClick={handleToggleBookmark}
                    className={`p-2 rounded-lg text-xs font-medium transition-colors ${
                      isBookmarked
                        ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 border border-amber-300 dark:border-amber-700'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 hover:bg-slate-200 dark:text-slate-300'
                    }`}
                    title={isBookmarked ? 'Saved in bookmarks' : 'Bookmark this lesson'}
                  >
                    <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {onOpenChat && (
                    <button
                      onClick={() => onOpenChat(lesson.title)}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 hover:bg-blue-100 dark:hover:bg-blue-900/40 rounded-lg border border-blue-200 dark:border-blue-800 transition-colors"
                      title="Ask Gemini AI Tutor about this lesson"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                      <span>Ask AI Tutor</span>
                    </button>
                  )}

                  <button
                    onClick={handlePrint}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    title="Print lesson or save as PDF"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print Lesson</span>
                  </button>

                  <button
                    onClick={handleShare}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  >
                    {shareToast ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Share2 className="w-3.5 h-3.5" />}
                    <span>{shareToast ? 'Link Copied!' : 'Share'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Learning Objectives Box */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
                <BookOpen className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                Lesson Learning Objectives
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                {lesson.objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">•</span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Content Sections */}
            {lesson.contentSections.map((section, idx) => (
              <section key={idx} className="space-y-4">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-2">
                  {section.heading}
                </h2>

                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {p}
                  </p>
                ))}

                {/* Callout box */}
                {section.callout && (
                  <div className="p-4 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/60 text-xs text-slate-800 dark:text-slate-200 space-y-1">
                    <div className="font-semibold text-blue-900 dark:text-blue-300 flex items-center gap-1.5">
                      <Lightbulb className="w-4 h-4 text-blue-600" />
                      <span>{section.callout.title}</span>
                    </div>
                    <p className="leading-relaxed text-blue-950 dark:text-blue-200">
                      {section.callout.message}
                    </p>
                  </div>
                )}

                {/* Table */}
                {section.table && (
                  <div className="overflow-x-auto my-4">
                    <table className="w-full text-left text-xs border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                      <thead className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                        <tr>
                          {section.table.headers.map((h, hIdx) => (
                            <th key={hIdx} className="p-3 font-semibold">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="p-3 text-slate-700 dark:text-slate-300">{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* ASCII Diagram */}
                {section.diagram && (
                  <div className="my-4 space-y-1">
                    <div className="p-4 bg-slate-950 text-slate-200 rounded-xl font-mono text-xs overflow-x-auto border border-slate-800">
                      <pre>{section.diagram.asciiArt}</pre>
                    </div>
                    <p className="text-[11px] text-slate-400 italic text-center">
                      {section.diagram.caption}
                    </p>
                  </div>
                )}

                {/* Code Block */}
                {section.code && (
                  <div className="my-4 space-y-1">
                    <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800 text-xs font-mono text-slate-300 rounded-t-xl">
                      <span>{section.code.filename || `${section.code.language} example`}</span>
                      <button
                        onClick={() => copyCode(section.code!.code, `code_${idx}`)}
                        className="flex items-center gap-1 text-[11px] hover:text-white transition-colors"
                      >
                        {copiedCodeId === `code_${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedCodeId === `code_${idx}` ? 'Copied' : 'Copy Code'}</span>
                      </button>
                    </div>
                    <pre className="p-4 bg-slate-950 text-slate-100 rounded-b-xl font-mono text-xs overflow-x-auto leading-relaxed border border-slate-800 border-t-0">
                      <code>{section.code.code}</code>
                    </pre>
                    {section.code.output && (
                      <div className="p-3 bg-slate-900 text-emerald-400 font-mono text-xs rounded-xl border border-slate-800">
                        <span className="text-[10px] uppercase text-slate-500 block mb-1">Expected Output:</span>
                        <pre>{section.code.output}</pre>
                      </div>
                    )}
                  </div>
                )}
              </section>
            ))}

            {/* In-Article Responsive Ad Block */}
            <AdSenseBlock slotType="in-article" onOpenGuide={onOpenAdSenseGuide} className="no-print" />

            {/* Practical Example Walkthrough */}
            {lesson.practicalExample && (
              <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-3">
                <h3 className="font-bold text-sm text-slate-900 dark:text-white uppercase tracking-wider">
                  Practical Real-World Walkthrough
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 italic">
                  Scenario: {lesson.practicalExample.scenario}
                </p>
                <ol className="list-decimal list-inside space-y-2 text-xs text-slate-700 dark:text-slate-300">
                  {lesson.practicalExample.walkthrough.map((step, sIdx) => (
                    <li key={sIdx}>{step}</li>
                  ))}
                </ol>
              </div>
            )}

            {/* Key Takeaways */}
            <div className="p-6 rounded-2xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/50 space-y-3">
              <h3 className="font-bold text-sm text-blue-900 dark:text-blue-300 uppercase tracking-wide">
                Summary & Key Takeaways
              </h3>
              <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                {lesson.keyTakeaways.map((takeaway, tIdx) => (
                  <li key={tIdx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Practice Exercises with Revealable Solutions */}
            {lesson.practiceExercises.length > 0 && (
              <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Practice Exercises
                </h3>
                <div className="space-y-3">
                  {lesson.practiceExercises.map((ex, eIdx) => {
                    const isRevealed = revealedSolutions[eIdx];
                    return (
                      <div key={eIdx} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 space-y-2">
                        <div className="font-semibold text-xs text-slate-900 dark:text-white">
                          Q{eIdx + 1}: {ex.question}
                        </div>
                        {ex.hint && (
                          <p className="text-xs text-slate-500 italic">Hint: {ex.hint}</p>
                        )}
                        <button
                          onClick={() => toggleSolution(eIdx)}
                          className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline pt-1 block"
                        >
                          {isRevealed ? 'Hide Solution' : 'Reveal Solution & Explanation'}
                        </button>
                        {isRevealed && (
                          <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-200 space-y-1">
                            <div><strong>Solution:</strong> {ex.solution}</div>
                            <div className="text-slate-500 dark:text-slate-400">{ex.explanation}</div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Previous and Next Lesson Navigation */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-8 border-t border-slate-200 dark:border-slate-800 no-print">
              {prevLesson ? (
                <button
                  onClick={() => onNavigateLesson(prevLesson.id)}
                  className="flex items-center gap-2 text-left p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group"
                >
                  <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
                  <div>
                    <span className="text-[11px] text-slate-400 uppercase">Previous Lesson</span>
                    <p className="text-xs font-semibold text-slate-900 dark:text-white group-hover:text-blue-600">
                      {prevLesson.title}
                    </p>
                  </div>
                </button>
              ) : <div />}

              {nextLesson ? (
                <button
                  onClick={() => onNavigateLesson(nextLesson.id)}
                  className="flex items-center gap-2 text-right p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group sm:ml-auto"
                >
                  <div>
                    <span className="text-[11px] text-slate-400 uppercase">Next Lesson</span>
                    <p className="text-xs font-semibold text-slate-900 dark:text-white group-hover:text-blue-600">
                      {nextLesson.title}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
                </button>
              ) : <div />}
            </div>

          </main>

          {/* Sidebar Area: Course Chapters & Sidebar Ad Unit */}
          <aside className="lg:col-span-4 space-y-6 no-print">
            
            {/* Course Outline Navigator */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4">
              <div>
                <span className="text-xs text-slate-400 uppercase">Current Course</span>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                  {course.title}
                </h3>
              </div>

              <div className="space-y-3">
                {course.chapters.map((ch) => (
                  <div key={ch.id} className="space-y-1.5">
                    <span className="text-xs font-semibold text-slate-500 block">
                      {ch.title}
                    </span>
                    <div className="space-y-1">
                      {ch.lessonIds.map((lId) => {
                        const lItem = LESSONS.find((l) => l.id === lId);
                        if (!lItem) return null;
                        const isCurrent = lItem.id === lesson.id;
                        return (
                          <button
                            key={lId}
                            onClick={() => onNavigateLesson(lId)}
                            className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between transition-colors ${
                              isCurrent
                                ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-semibold'
                                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                          >
                            <span className="truncate">{lItem.title}</span>
                            <span className="text-[10px] text-slate-400 shrink-0 ml-2">{lItem.readTimeMinutes}m</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar Display Ad Unit */}
            <AdSenseBlock slotType="sidebar" onOpenGuide={onOpenAdSenseGuide} />

          </aside>

        </div>

      </div>
    </div>
  );
};
