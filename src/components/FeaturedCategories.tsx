import React from 'react';
import { 
  Code2, 
  Network, 
  Cpu, 
  HardDrive, 
  Globe, 
  Database, 
  ShieldCheck, 
  GraduationCap,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Award,
  Layers,
  Terminal,
  Zap
} from 'lucide-react';
import { CATEGORIES, COURSES, LESSONS } from '../data/coursesData';
import { ARTICLES } from '../data/articlesData';
import { CategoryId, ActiveView } from '../types';

interface FeaturedCategoriesProps {
  onSelectCategory: (catId: CategoryId) => void;
  onSelectCourse: (courseId: string) => void;
  onSelectLesson: (lessonId: string) => void;
  onNavigate: (view: ActiveView) => void;
}

export const FeaturedCategories: React.FC<FeaturedCategoriesProps> = ({
  onSelectCategory,
  onSelectCourse,
  onSelectLesson,
  onNavigate,
}) => {
  const getIcon = (id: CategoryId) => {
    switch (id) {
      case 'programming': return <Code2 className="w-5 h-5 text-blue-600" />;
      case 'networking': return <Network className="w-5 h-5 text-indigo-600" />;
      case 'operating-systems': return <Cpu className="w-5 h-5 text-emerald-600" />;
      case 'fundamentals': return <HardDrive className="w-5 h-5 text-amber-600" />;
      case 'web-dev': return <Globe className="w-5 h-5 text-cyan-600" />;
      case 'databases': return <Database className="w-5 h-5 text-orange-600" />;
      case 'cybersecurity': return <ShieldCheck className="w-5 h-5 text-rose-600" />;
      case 'exam-prep': return <GraduationCap className="w-5 h-5 text-purple-600" />;
    }
  };

  const popularCourses = COURSES.filter((c) => c.featured);

  return (
    <div className="space-y-16">
      
      {/* 1. FEATURED LEARNING CATEGORIES */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Curriculum Disciplines
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Explore 8 foundational fields of computing, structured from silicon to software.
            </p>
          </div>
          <button
            onClick={() => onNavigate('courses')}
            className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 self-start sm:self-auto"
          >
            <span>View All Curricula</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500 text-left transition-all hover:shadow-xs group flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 w-fit">
                  {getIcon(cat.id)}
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </div>

              <div className="pt-4 mt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                <span>{cat.count} Core Lessons</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-blue-600 transition-colors" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 2. POPULAR COURSES SPOTLIGHT */}
      <section className="space-y-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Popular Learning Courses
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Student-favorite pathways featuring code examples, architectural diagrams, and practice problems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {popularCourses.slice(0, 3).map((course) => {
            const courseLessons = LESSONS.filter((l) => l.courseId === course.id);
            const firstLessonId = courseLessons[0]?.id;

            return (
              <div
                key={course.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between hover:border-slate-300 dark:hover:border-slate-700 transition-all hover:shadow-xs group"
              >
                <div className="space-y-3">
                  {/* Clean unboxed metadata (anti-slop) */}
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-blue-600 dark:text-blue-400 capitalize">{course.categoryId}</span>
                    <span aria-hidden="true">·</span>
                    <span>{course.level}</span>
                    <span aria-hidden="true">·</span>
                    <span>{course.estimatedHours} hrs</span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                    {course.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                    {course.shortDescription}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-mono">
                    {courseLessons.length} lessons
                  </span>
                  {firstLessonId && (
                    <button
                      onClick={() => onSelectLesson(firstLessonId)}
                      className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      <span>Start Learning</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. INTERACTIVE QUIZ & SIMULATOR PREVIEW BANNER */}
      <section className="p-8 rounded-3xl bg-slate-900 text-white relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 uppercase tracking-wider">
            <Zap className="w-4 h-4" />
            <span>Interactive Learning Lab</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Stop Memorizing. Start Visualizing.
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Flip 8-bit switches to see electrical binary convert live to decimal and hex, test OSI packet encapsulation down all 7 layers, watch CPU scheduling Gantt charts balance burst times, and practice live SQL queries.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => onNavigate('tools')}
              className="px-5 py-2.5 text-xs font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-xl transition-colors shadow-xs"
            >
              Open Interactive Simulators
            </button>
            <button
              onClick={() => onNavigate('quizzes')}
              className="px-5 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors"
            >
              Test Knowledge with Quizzes
            </button>
          </div>
        </div>
      </section>

      {/* 4. RECOMMENDED LEARNING PATHS */}
      <section className="space-y-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Curated Learning Paths
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Targeted sequencing tailored for specific career goals and academic milestones.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">Path 01</span>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Zero-to-Code: Software Fundamentals
              </h3>
              <p className="text-xs text-slate-500">
                Start with Von Neumann computer hardware, transition into Java variables and OOP design, and master Big-O notation.
              </p>
            </div>
            <ul className="text-xs space-y-1.5 text-slate-600 dark:text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>1. Von Neumann & CPU Cycle</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>2. Java Bytecode & JVM</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>3. Object-Oriented Design</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>4. Big-O Complexity</span>
              </li>
            </ul>
            <button
              onClick={() => onSelectLesson('fund-cpu-von-neumann')}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline pt-2 block"
            >
              Start Path 01 &rarr;
            </button>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">Path 02</span>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Systems & Infrastructure Engineering
              </h3>
              <p className="text-xs text-slate-500">
                Understand the physical internet: the OSI 7-layer stack, TCP 3-way handshakes, CPU scheduling, and virtual memory.
              </p>
            </div>
            <ul className="text-xs space-y-1.5 text-slate-600 dark:text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>1. OSI 7-Layer Protocol Stack</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>2. TCP vs. UDP Protocols</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>3. OS Process States & PCB</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>4. CPU Scheduling & Paging</span>
              </li>
            </ul>
            <button
              onClick={() => onSelectLesson('net-osi-7-layer-model')}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline pt-2 block"
            >
              Start Path 02 &rarr;
            </button>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Path 03</span>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Full-Stack & Database Architecture
              </h3>
              <p className="text-xs text-slate-500">
                Master semantic HTML5, CSS Flexbox/Grid layouts, JavaScript async/await, SQL joins, and 3NF database normalization.
              </p>
            </div>
            <ul className="text-xs space-y-1.5 text-slate-600 dark:text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>1. Semantic HTML & Flexbox</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>2. Modern JS & Async/Await</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>3. Relational SQL & Joins</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>4. 1NF to 3NF Normalization</span>
              </li>
            </ul>
            <button
              onClick={() => onSelectLesson('web-semantic-html-css-layouts')}
              className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline pt-2 block"
            >
              Start Path 03 &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* 5. STUDENT LEARNING RESOURCES */}
      <section className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Free Student Learning Resources
          </h3>
          <p className="text-xs text-slate-500">
            Every tool on CS Made Simple is designed to work offline, in your browser, with zero subscription fees.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <h4 className="font-semibold text-xs text-slate-900 dark:text-white">Clean Print Mode</h4>
            <p className="text-[11px] text-slate-500 mt-1">
              Click &quot;Print Lesson&quot; on any lesson to generate clean PDF study sheets with stripped advertising and optimized fonts.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <h4 className="font-semibold text-xs text-slate-900 dark:text-white">Local Privacy Sync</h4>
            <p className="text-[11px] text-slate-500 mt-1">
              Export and import your entire learning history and bookmarks as a single JSON file anytime without creating an account.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <h4 className="font-semibold text-xs text-slate-900 dark:text-white">University Exam Rubrics</h4>
            <p className="text-[11px] text-slate-500 mt-1">
              Access real university-level model answers with detailed marking scheme breakdowns and common exam pitfall warnings.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};
