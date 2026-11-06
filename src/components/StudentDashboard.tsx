import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Bookmark, 
  Award, 
  Clock, 
  ArrowRight, 
  Trash2, 
  Download, 
  Upload, 
  AlertCircle,
  BookOpen,
  Sparkles
} from 'lucide-react';
import { 
  getStoredProgress, 
  clearAllProgress, 
  exportProgressAsJSON, 
  importProgressFromJSON 
} from '../utils/storage';
import { UserProgress, Course, Lesson } from '../types';
import { COURSES, LESSONS, CATEGORIES } from '../data/coursesData';

interface StudentDashboardProps {
  onNavigateLesson: (lessonId: string) => void;
  onExploreCourses: () => void;
  onTakeQuiz: () => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  onNavigateLesson,
  onExploreCourses,
  onTakeQuiz,
}) => {
  const [progress, setProgress] = useState<UserProgress>(getStoredProgress());
  const [importStatus, setImportStatus] = useState<string | null>(null);

  const refreshProgress = () => {
    setProgress(getStoredProgress());
  };

  const handleClearProgress = () => {
    if (window.confirm('Are you sure you want to clear your local learning progress and bookmarks?')) {
      clearAllProgress();
      refreshProgress();
    }
  };

  const handleExport = () => {
    const json = exportProgressAsJSON();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cs_made_simple_progress_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const success = importProgressFromJSON(content);
      if (success) {
        setImportStatus('Progress restored successfully!');
        refreshProgress();
      } else {
        setImportStatus('Invalid progress backup file.');
      }
      setTimeout(() => setImportStatus(null), 3000);
    };
    reader.readAsText(file);
  };

  // Compute stats
  const totalLessonsCount = LESSONS.length;
  const completedCount = progress.completedLessons.length;
  const completionPercentage = Math.round((completedCount / totalLessonsCount) * 100);

  // Completed lesson models
  const completedLessons = LESSONS.filter((l) => progress.completedLessons.includes(l.id));
  const bookmarkedLessons = LESSONS.filter((l) => progress.bookmarkedLessons.includes(l.id));

  // Find recommended next lesson
  const nextUnfinishedLesson = LESSONS.find((l) => !progress.completedLessons.includes(l.id)) || LESSONS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Student Learning Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Track your course completion, saved lesson bookmarks, and interactive quiz history.
        </p>
      </div>

      {/* Honest LocalStorage Privacy Banner (as instructed by prompt) */}
      <div className="p-4 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/50 flex items-start gap-3 text-xs text-blue-950 dark:text-blue-200">
        <AlertCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-semibold">Local Device Storage Notice</p>
          <p className="leading-relaxed opacity-90">
            Your learning progress, bookmarks, and quiz scores are stored entirely in your browser&apos;s local storage on this device. We respect your privacy: no sign-in or tracking cookies are required. To transfer your progress between computers or browsers, use the Export/Import Backup feature below.
          </p>
        </div>
      </div>

      {/* Metric Cards (Zero-pill discipline, clean typography) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Curriculum Progress</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white">
            {completedCount} <span className="text-sm font-normal text-slate-500">/ {totalLessonsCount} lessons</span>
          </div>
          {/* Progress bar */}
          <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mt-2">
            <div
              className="h-full bg-emerald-500 rounded-full"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
          <span className="text-[11px] text-slate-500 block">{completionPercentage}% overall completion</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Saved Bookmarks</span>
            <Bookmark className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white">
            {bookmarkedLessons.length}
          </div>
          <p className="text-[11px] text-slate-500">
            Lessons marked for rapid revision
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Quizzes Attempted</span>
            <Award className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white">
            {progress.quizAttempts.length}
          </div>
          <p className="text-[11px] text-slate-500">
            Recorded multiple-choice test attempts
          </p>
        </div>

      </div>

      {/* Recommended Next Lesson Spotlight */}
      {nextUnfinishedLesson && (
        <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-900 to-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-blue-300 font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Recommended Next Lesson</span>
            </div>
            <h3 className="text-xl font-bold">
              {nextUnfinishedLesson.title}
            </h3>
            <p className="text-xs text-slate-300 max-w-xl">
              {nextUnfinishedLesson.summary}
            </p>
          </div>
          <button
            onClick={() => onNavigateLesson(nextUnfinishedLesson.id)}
            className="px-4 py-2.5 text-xs font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-xl transition-colors whitespace-nowrap self-start sm:self-auto shrink-0 shadow-sm"
          >
            Continue Learning
          </button>
        </div>
      )}

      {/* Two-Column: Bookmarks & Quiz History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Bookmarks Section */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-amber-500" />
              Saved Lessons ({bookmarkedLessons.length})
            </h3>
          </div>

          {bookmarkedLessons.length === 0 ? (
            <div className="py-8 text-center text-slate-400 text-xs">
              No bookmarked lessons yet. Click the bookmark icon on any lesson to save it here for fast review.
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {bookmarkedLessons.map((l) => (
                <div key={l.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <button
                      onClick={() => onNavigateLesson(l.id)}
                      className="text-xs font-semibold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 text-left block truncate"
                    >
                      {l.title}
                    </button>
                    <span className="text-[11px] text-slate-500 capitalize">{l.categoryId} · {l.readTimeMinutes} min read</span>
                  </div>
                  <button
                    onClick={() => onNavigateLesson(l.id)}
                    className="p-1.5 text-slate-400 hover:text-blue-600 rounded-lg"
                    title="Read Lesson"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quiz Attempts History */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Award className="w-4 h-4 text-blue-500" />
              Recent Quiz Attempts ({progress.quizAttempts.length})
            </h3>
            <button
              onClick={onTakeQuiz}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
            >
              Take a Quiz
            </button>
          </div>

          {progress.quizAttempts.length === 0 ? (
            <div className="py-8 text-center text-slate-400 text-xs">
              No quizzes recorded yet. Take an interactive quiz to test your comprehension.
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {progress.quizAttempts.slice(0, 5).map((att) => (
                <div key={att.id} className="py-3 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white capitalize">
                      {att.categoryId === 'all' ? 'Comprehensive CS' : att.categoryId} Quiz
                    </div>
                    <span className="text-[11px] text-slate-400">{att.date} · Level: {att.difficulty}</span>
                  </div>
                  <div className="text-right">
                    <span className={`font-mono font-bold text-sm ${
                      att.percentage >= 80 ? 'text-emerald-600 dark:text-emerald-400' : 'text-blue-600 dark:text-blue-400'
                    }`}>
                      {att.score}/{att.totalQuestions} ({att.percentage}%)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Progress Management: Backup & Reset */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-0.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
            Data Portability & Backup
          </h4>
          <p className="text-xs text-slate-500">
            Export your learning progress to a JSON file or restore from a previous backup.
          </p>
          {importStatus && <span className="text-xs text-emerald-600 font-semibold">{importStatus}</span>}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleExport}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Backup</span>
          </button>

          <label className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            <span>Restore Backup</span>
            <input type="file" accept=".json" onChange={handleImportFile} className="hidden" />
          </label>

          <button
            onClick={handleClearProgress}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors ml-2"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Reset All Progress</span>
          </button>
        </div>
      </div>

    </div>
  );
};
