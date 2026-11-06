export type CategoryId = 
  | 'programming'
  | 'networking'
  | 'operating-systems'
  | 'fundamentals'
  | 'web-dev'
  | 'databases'
  | 'cybersecurity'
  | 'exam-prep';

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface CodeSnippet {
  language: string;
  filename?: string;
  code: string;
  output?: string;
  explanation?: string;
}

export interface PracticeExercise {
  question: string;
  hint?: string;
  solution: string;
  explanation: string;
}

export interface InteractiveVisualizerType {
  type: 'osi-model' | 'binary-converter' | 'cpu-scheduler' | 'sql-sandbox';
  title: string;
  caption: string;
}

export interface Lesson {
  id: string;
  courseId: string;
  categoryId: CategoryId;
  title: string;
  slug: string;
  summary: string;
  readTimeMinutes: number;
  difficulty: DifficultyLevel;
  objectives: string[];
  contentSections: {
    heading: string;
    paragraphs: string[];
    callout?: {
      type: 'tip' | 'warning' | 'info' | 'key-concept';
      title: string;
      message: string;
    };
    code?: CodeSnippet;
    diagram?: {
      title: string;
      asciiArt?: string;
      caption: string;
    };
    table?: {
      headers: string[];
      rows: string[][];
    };
  }[];
  visualizer?: InteractiveVisualizerType;
  practicalExample?: {
    scenario: string;
    walkthrough: string[];
  };
  keyTakeaways: string[];
  practiceExercises: PracticeExercise[];
  relatedLessonIds: string[];
  order: number;
}

export interface Chapter {
  id: string;
  title: string;
  description: string;
  lessonIds: string[];
}

export interface Course {
  id: string;
  categoryId: CategoryId;
  title: string;
  shortDescription: string;
  fullDescription: string;
  level: DifficultyLevel;
  iconName: string;
  estimatedHours: number;
  totalLessons: number;
  learningObjectives: string[];
  prerequisites: string[];
  chapters: Chapter[];
  featured?: boolean;
}

export interface QuizQuestion {
  id: string;
  categoryId: CategoryId;
  courseId?: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  difficulty: DifficultyLevel;
  codeSnippet?: string;
}

export interface QuizAttempt {
  id: string;
  categoryId: CategoryId | 'all';
  score: number;
  totalQuestions: number;
  percentage: number;
  date: string;
  difficulty: DifficultyLevel | 'Mixed';
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  author: string;
  date: string;
  readTime: string;
  category: CategoryId;
  summary: string;
  content: string[];
  keyPoints: string[];
}

export interface ExamNote {
  id: string;
  title: string;
  category: CategoryId;
  level: string;
  summary: string;
  highYieldConcepts: {
    term: string;
    definition: string;
    examTrap?: string;
  }[];
  modelQuestions: {
    question: string;
    marks: number;
    modelAnswer: string;
    markingCriteria: string[];
  }[];
}

export interface UserProgress {
  completedLessons: string[]; // lesson ids
  bookmarkedLessons: string[]; // lesson ids
  quizAttempts: QuizAttempt[];
  lastVisitedLessonId?: string;
  preferredTheme: 'light' | 'dark' | 'system';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  modelUsed?: string;
}

export type ChatRole = 'tutor' | 'code_expert' | 'quiz_master';
export type ChatTaskType = 'general' | 'fast' | 'complex';

export type ActiveView = 
  | 'home'
  | 'courses'
  | 'course-detail'
  | 'lesson'
  | 'quizzes'
  | 'tools'
  | 'chat'
  | 'exam-prep'
  | 'articles'
  | 'article-detail'
  | 'dashboard'
  | 'search'
  | 'about'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'disclaimer'
  | 'deployment-guide'
  | 'not-found';
