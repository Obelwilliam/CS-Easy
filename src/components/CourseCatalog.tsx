import React, { useState } from 'react';
import { 
  BookOpen, 
  Clock, 
  GraduationCap, 
  ArrowRight, 
  Check, 
  Search,
  Filter
} from 'lucide-react';
import { COURSES, LESSONS, CATEGORIES } from '../data/coursesData';
import { Course, CategoryId, DifficultyLevel } from '../types';

interface CourseCatalogProps {
  onSelectCourse: (courseId: string) => void;
  onSelectLesson: (lessonId: string) => void;
}

export const CourseCatalog: React.FC<CourseCatalogProps> = ({
  onSelectCourse,
  onSelectLesson,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [selectedLevel, setSelectedLevel] = useState<DifficultyLevel | 'all'>('all');
  const [searchFilter, setSearchFilter] = useState('');

  const filteredCourses = COURSES.filter((course) => {
    const matchCat = selectedCategory === 'all' || course.categoryId === selectedCategory;
    const matchLevel = selectedLevel === 'all' || course.level === selectedLevel;
    const matchSearch = course.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
                        course.shortDescription.toLowerCase().includes(searchFilter.toLowerCase());
    return matchCat && matchLevel && matchSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Catalog Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          All Computer Science Courses
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Structured, comprehensive curricula designed for university students, beginners, and self-learners. 100% free with practical code walkthroughs.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-4">
        
        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder="Search course titles or concepts..."
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Category Filter Buttons */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 text-xs">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${
              selectedCategory === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            All Disciplines
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Courses Grid */}
      {filteredCourses.length === 0 ? (
        <div className="py-16 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-sm text-slate-500">No courses match your filter parameters.</p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSelectedLevel('all');
              setSearchFilter('');
            }}
            className="mt-3 text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => {
            const courseLessons = LESSONS.filter((l) => l.courseId === course.id);
            const firstLessonId = courseLessons[0]?.id;

            return (
              <div
                key={course.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between hover:border-slate-300 dark:hover:border-slate-700 transition-all hover:shadow-xs group"
              >
                <div className="space-y-3">
                  
                  {/* Clean unboxed metadata (anti-slop zero pill discipline) */}
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-blue-600 dark:text-blue-400 capitalize">
                      {course.categoryId}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{course.level}</span>
                    <span aria-hidden="true">·</span>
                    <span>{course.estimatedHours} hrs</span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {course.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                    {course.shortDescription}
                  </p>

                  {/* Chapter preview list */}
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                      Course Chapters
                    </span>
                    <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                      {course.chapters.map((ch) => (
                        <li key={ch.id} className="flex items-center gap-1.5 truncate">
                          <Check className="w-3 h-3 text-emerald-500 shrink-0" />
                          <span className="truncate">{ch.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                <div className="pt-5 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-500">
                    {courseLessons.length} lessons available
                  </span>

                  {firstLessonId ? (
                    <button
                      onClick={() => onSelectLesson(firstLessonId)}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 hover:underline"
                    >
                      <span>Start Course</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <span className="text-xs text-slate-400">Coming soon</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
