import React, { useState } from 'react';
import { 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  ArrowRight, 
  Award, 
  HelpCircle, 
  Filter,
  Check,
  Clock,
  Sparkles
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quizzesData';
import { QuizQuestion, CategoryId, DifficultyLevel } from '../types';
import { recordQuizAttempt } from '../utils/storage';

export const QuizEngine: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel | 'all'>('all');

  // Filter questions based on category and difficulty
  const questions: QuizQuestion[] = QUIZ_QUESTIONS.filter((q) => {
    const matchCat = selectedCategory === 'all' || q.categoryId === selectedCategory;
    const matchDiff = selectedDifficulty === 'all' || q.difficulty === selectedDifficulty;
    return matchCat && matchDiff;
  });

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);
  const [userAnswers, setUserAnswers] = useState<{ questionId: string; selected: number; isCorrect: boolean }[]>([]);

  const currentQuestion = questions[currentIndex];

  const handleSelectOption = (index: number) => {
    if (isAnswered) return; // prevent changing answer after submission
    setSelectedOption(index);
    setIsAnswered(true);

    const isCorrect = index === currentQuestion.correctAnswerIndex;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    setUserAnswers((prev) => [
      ...prev,
      {
        questionId: currentQuestion.id,
        selected: index,
        isCorrect,
      },
    ]);
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      // Quiz complete!
      setQuizFinished(true);
      const total = questions.length;
      const pct = Math.round((score / total) * 100);
      recordQuizAttempt({
        categoryId: selectedCategory,
        score,
        totalQuestions: total,
        percentage: pct,
        difficulty: selectedDifficulty === 'all' ? 'Mixed' : selectedDifficulty,
      });
    }
  };

  const handleRestartQuiz = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
    setUserAnswers([]);
  };

  const handleCategoryChange = (cat: CategoryId | 'all') => {
    setSelectedCategory(cat);
    handleRestartQuiz();
  };

  const handleDifficultyChange = (diff: DifficultyLevel | 'all') => {
    setSelectedDifficulty(diff);
    handleRestartQuiz();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Title */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Interactive CS Knowledge Quizzes
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Test your conceptual understanding with instant feedback, explanations, and score tracking. Zero account required.
        </p>
      </div>

      {/* Filter Bar (Zero-pill discipline: segmented interactive buttons) */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 mb-6 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase text-slate-500">
            <Filter className="w-3.5 h-3.5" />
            <span>Discipline:</span>
          </div>

          <div className="flex flex-wrap gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs">
            {[
              { id: 'all', label: 'All Subjects' },
              { id: 'programming', label: 'Java & Coding' },
              { id: 'networking', label: 'Networking' },
              { id: 'operating-systems', label: 'Operating Systems' },
              { id: 'fundamentals', label: 'Fundamentals' },
              { id: 'web-dev', label: 'Web Dev' },
              { id: 'cybersecurity', label: 'Cybersecurity' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id as any)}
                className={`px-3 py-1.5 rounded-md font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <span className="text-xs font-semibold uppercase text-slate-500">Difficulty Level:</span>
          <div className="flex gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs">
            {[
              { id: 'all', label: 'All Levels' },
              { id: 'Beginner', label: 'Beginner' },
              { id: 'Intermediate', label: 'Intermediate' },
              { id: 'Advanced', label: 'University Exam' },
            ].map((d) => (
              <button
                key={d.id}
                onClick={() => handleDifficultyChange(d.id as any)}
                className={`px-3 py-1 rounded-md font-medium transition-colors ${
                  selectedDifficulty === d.id
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* QUIZ ARENA OR COMPLETED RESULTS */}
      {questions.length === 0 ? (
        <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-sm text-slate-500">No questions available matching the selected filter criteria.</p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSelectedDifficulty('all');
            }}
            className="mt-3 px-4 py-2 text-xs font-semibold text-blue-600 hover:underline"
          >
            Reset Filters
          </button>
        </div>
      ) : !quizFinished ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
          
          {/* Progress Header */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-semibold text-slate-900 dark:text-white">
                Question {currentIndex + 1} of {questions.length}
              </span>
              <span>Score: {score} / {currentIndex + (isAnswered ? 1 : 0)}</span>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600 rounded-full transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Body */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="capitalize">{currentQuestion.categoryId}</span>
              <span aria-hidden="true">·</span>
              <span>{currentQuestion.difficulty}</span>
            </div>

            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              {currentQuestion.question}
            </h2>

            {/* Optional Code Snippet */}
            {currentQuestion.codeSnippet && (
              <pre className="p-3 bg-slate-950 text-slate-100 rounded-xl font-mono text-xs overflow-x-auto border border-slate-800">
                <code>{currentQuestion.codeSnippet}</code>
              </pre>
            )}
          </div>

          {/* 4 Answer Options */}
          <div className="space-y-3 pt-2">
            {currentQuestion.options.map((option, idx) => {
              const isChosen = selectedOption === idx;
              const isCorrect = idx === currentQuestion.correctAnswerIndex;

              let style = 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-blue-400 dark:hover:border-blue-500';

              if (isAnswered) {
                if (isCorrect) {
                  style = 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold';
                } else if (isChosen && !isCorrect) {
                  style = 'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-900 dark:text-rose-200 line-through';
                } else {
                  style = 'opacity-40 border-slate-200 dark:border-slate-800 text-slate-500';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  disabled={isAnswered}
                  className={`w-full p-4 rounded-xl border text-left flex items-start gap-3 transition-all ${style}`}
                >
                  <span className="w-6 h-6 rounded-md bg-white dark:bg-slate-900 border border-current text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="text-sm flex-1">{option}</span>
                  {isAnswered && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  )}
                  {isAnswered && isChosen && !isCorrect && (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation Box when Answered */}
          {isAnswered && (
            <div className={`p-4 rounded-xl border transition-all ${
              selectedOption === currentQuestion.correctAnswerIndex
                ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                : 'bg-amber-50/70 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200'
            }`}>
              <div className="flex items-center gap-2 font-semibold text-xs mb-1">
                <HelpCircle className="w-4 h-4 shrink-0" />
                <span>
                  {selectedOption === currentQuestion.correctAnswerIndex ? 'Correct!' : 'Explanation:'}
                </span>
              </div>
              <p className="text-xs leading-relaxed">{currentQuestion.explanation}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={handleRestartQuiz}
              className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Restart Quiz
            </button>

            {isAnswered && (
              <button
                onClick={handleNextQuestion}
                className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors shadow-sm ml-auto"
              >
                <span>{currentIndex + 1 < questions.length ? 'Next Question' : 'View Results'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      ) : (
        /* QUIZ RESULTS SCREEN */
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-blue-50 dark:bg-blue-950/50 text-blue-600 mx-auto flex items-center justify-center">
            <Award className="w-8 h-8" />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Quiz Completed!
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              You scored {score} out of {questions.length} ({Math.round((score / questions.length) * 100)}%)
            </p>
          </div>

          {/* Score tier badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm font-semibold">
            {score / questions.length >= 0.8 ? (
              <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <Check className="w-4 h-4" /> Mastery Demonstrated! Excellent job.
              </span>
            ) : score / questions.length >= 0.5 ? (
              <span className="text-blue-600 dark:text-blue-400">
                Good effort! Review the explanations to reinforce concepts.
              </span>
            ) : (
              <span className="text-amber-600 dark:text-amber-400">
                Keep practicing. Re-reading the corresponding lessons will help.
              </span>
            )}
          </div>

          <div className="pt-4 flex justify-center gap-3">
            <button
              onClick={handleRestartQuiz}
              className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Retake Quiz
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
