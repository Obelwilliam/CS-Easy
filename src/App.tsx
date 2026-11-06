import React, { useState, useEffect } from 'react';
import { ActiveView, CategoryId } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedCategories } from './components/FeaturedCategories';
import { CourseCatalog } from './components/CourseCatalog';
import { LessonReader } from './components/LessonReader';
import { QuizEngine } from './components/QuizEngine';
import { InteractiveTools } from './components/InteractiveTools';
import { StudentDashboard } from './components/StudentDashboard';
import { ExamPrepView } from './components/ExamPrepView';
import { ArticlesSection } from './components/ArticlesSection';
import { LegalPages } from './components/LegalPages';
import { SearchModal } from './components/SearchModal';
import { AdSenseBlock } from './components/AdSenseBlock';
import { AdSenseGuideModal } from './components/AdSenseGuideModal';
import { FreeDeploymentGuideModal } from './components/FreeDeploymentGuideModal';
import { Footer } from './components/Footer';
import { getStoredProgress, saveProgress } from './utils/storage';
import { LESSONS } from './data/coursesData';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [currentLessonId, setCurrentLessonId] = useState<string>(LESSONS[0].id);
  const [isDark, setIsDark] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isAdSenseGuideOpen, setIsAdSenseGuideOpen] = useState<boolean>(false);
  const [isDeploymentGuideOpen, setIsDeploymentGuideOpen] = useState<boolean>(false);
  const [progressState, setProgressState] = useState(getStoredProgress());

  // Initialize theme from storage or system preference
  useEffect(() => {
    const saved = getStoredProgress();
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialDark = saved.preferredTheme === 'dark' || (saved.preferredTheme === 'system' && systemPrefersDark);
    
    setIsDark(initialDark);
    if (initialDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    const current = getStoredProgress();
    saveProgress({ ...current, preferredTheme: nextDark ? 'dark' : 'light' });
  };

  // Sync hash routing: #courses, #lesson/id, #quizzes, #tools, #exam-prep, #dashboard, etc.
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').trim();
      if (!hash) {
        setActiveView('home');
        return;
      }

      if (hash.startsWith('lesson/')) {
        const lessonId = hash.replace('lesson/', '');
        const exists = LESSONS.some((l) => l.id === lessonId);
        if (exists) {
          setCurrentLessonId(lessonId);
          setActiveView('lesson');
        } else {
          setActiveView('not-found');
        }
      } else if (
        [
          'home',
          'courses',
          'quizzes',
          'tools',
          'exam-prep',
          'articles',
          'dashboard',
          'about',
          'contact',
          'privacy',
          'terms',
          'disclaimer',
        ].includes(hash)
      ) {
        setActiveView(hash as ActiveView);
      } else {
        setActiveView('not-found');
      }
      setProgressState(getStoredProgress());
    };

    window.addEventListener('hashchange', handleHashChange);
    // initial check
    if (window.location.hash) {
      handleHashChange();
    }
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (view: ActiveView, extraId?: string) => {
    if (view === 'lesson' && extraId) {
      setCurrentLessonId(extraId);
      window.location.hash = `lesson/${extraId}`;
    } else if (view === 'home') {
      window.location.hash = '';
    } else {
      window.location.hash = view;
    }
    setActiveView(view);
    setProgressState(getStoredProgress());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Global keydown for search shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      
      {/* 3-Zone Compliant Top Navigation Bar */}
      <Navbar
        activeView={activeView}
        setActiveView={navigateTo}
        openSearch={() => setIsSearchOpen(true)}
        isDark={isDark}
        toggleTheme={toggleTheme}
        completedCount={progressState.completedLessons.length}
        bookmarkedCount={progressState.bookmarkedLessons.length}
      />

      {/* Main Content View Switcher */}
      <main className="flex-1">
        {activeView === 'home' && (
          <div className="space-y-12">
            <Hero
              onNavigate={navigateTo}
              onOpenSearch={() => setIsSearchOpen(true)}
              onSelectLesson={(id) => navigateTo('lesson', id)}
            />

            {/* Homepage Responsive Leaderboard Display Ad */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <AdSenseBlock slotType="leaderboard" onOpenGuide={() => setIsAdSenseGuideOpen(true)} />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
              <FeaturedCategories
                onSelectCategory={() => navigateTo('courses')}
                onSelectCourse={() => navigateTo('courses')}
                onSelectLesson={(id) => navigateTo('lesson', id)}
                onNavigate={navigateTo}
              />
            </div>
          </div>
        )}

        {activeView === 'courses' && (
          <CourseCatalog
            onSelectCourse={() => {}}
            onSelectLesson={(id) => navigateTo('lesson', id)}
          />
        )}

        {activeView === 'lesson' && (
          <LessonReader
            lessonId={currentLessonId}
            onNavigateLesson={(id) => navigateTo('lesson', id)}
            onBackToCourse={() => navigateTo('courses')}
            onOpenAdSenseGuide={() => setIsAdSenseGuideOpen(true)}
          />
        )}

        {activeView === 'quizzes' && <QuizEngine />}

        {activeView === 'tools' && <InteractiveTools />}

        {activeView === 'dashboard' && (
          <StudentDashboard
            onNavigateLesson={(id) => navigateTo('lesson', id)}
            onExploreCourses={() => navigateTo('courses')}
            onTakeQuiz={() => navigateTo('quizzes')}
          />
        )}

        {activeView === 'exam-prep' && (
          <ExamPrepView onTakeQuiz={() => navigateTo('quizzes')} />
        )}

        {activeView === 'articles' && <ArticlesSection />}

        {(activeView === 'about' ||
          activeView === 'contact' ||
          activeView === 'privacy' ||
          activeView === 'terms' ||
          activeView === 'disclaimer' ||
          activeView === 'not-found') && (
          <LegalPages
            view={activeView}
            onNavigate={navigateTo}
            onOpenSearch={() => setIsSearchOpen(true)}
          />
        )}
      </main>

      {/* Global Modals */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigateLesson={(id) => navigateTo('lesson', id)}
        onNavigateCourse={() => navigateTo('courses')}
        onNavigateArticle={() => navigateTo('articles')}
        onNavigateExam={() => navigateTo('exam-prep')}
      />

      <AdSenseGuideModal
        isOpen={isAdSenseGuideOpen}
        onClose={() => setIsAdSenseGuideOpen(false)}
      />

      <FreeDeploymentGuideModal
        isOpen={isDeploymentGuideOpen}
        onClose={() => setIsDeploymentGuideOpen(false)}
      />

      {/* Global Footer */}
      <Footer
        onNavigate={navigateTo}
        onOpenAdSenseGuide={() => setIsAdSenseGuideOpen(true)}
        onOpenDeploymentGuide={() => setIsDeploymentGuideOpen(true)}
      />

    </div>
  );
}
