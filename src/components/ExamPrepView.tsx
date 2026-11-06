import React, { useState } from 'react';
import { 
  GraduationCap, 
  HelpCircle, 
  AlertTriangle, 
  CheckCircle2, 
  BookOpen, 
  Award,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { EXAM_NOTES } from '../data/examPrepData';
import { ExamNote } from '../types';

interface ExamPrepViewProps {
  onTakeQuiz: () => void;
}

export const ExamPrepView: React.FC<ExamPrepViewProps> = ({ onTakeQuiz }) => {
  const [selectedNoteId, setSelectedNoteId] = useState<string>(EXAM_NOTES[0].id);
  const [openModelQuestions, setOpenModelQuestions] = useState<Record<number, boolean>>({ 0: true });

  const activeNote = EXAM_NOTES.find((n) => n.id === selectedNoteId) || EXAM_NOTES[0];

  const toggleModelAnswer = (idx: number) => {
    setOpenModelQuestions((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            University Exam Preparation & Revision Notes
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            High-yield definitions, common exam traps, and graded model examination answers for university Computer Science exams.
          </p>
        </div>

        <button
          onClick={onTakeQuiz}
          className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors whitespace-nowrap self-start sm:self-auto shrink-0"
        >
          Take Timed Practice Quiz
        </button>
      </div>

      {/* Note Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200 dark:border-slate-800">
        {EXAM_NOTES.map((note) => (
          <button
            key={note.id}
            onClick={() => {
              setSelectedNoteId(note.id);
              setOpenModelQuestions({ 0: true });
            }}
            className={`px-4 py-2 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors ${
              selectedNoteId === note.id
                ? 'bg-blue-600 text-white'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-50'
            }`}
          >
            {note.title.split(':')[0]}
          </button>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="space-y-8">
        
        {/* Note Overview Card */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-3">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-blue-600 dark:text-blue-400 capitalize">{activeNote.category}</span>
            <span aria-hidden="true">·</span>
            <span>{activeNote.level}</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {activeNote.title}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {activeNote.summary}
          </p>
        </div>

        {/* High-Yield Concepts & Exam Traps */}
        <div className="space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-blue-600" />
            High-Yield Concepts & Common Exam Traps
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeNote.highYieldConcepts.map((item, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-3 flex flex-col justify-between"
              >
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                    {item.term}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                    {item.definition}
                  </p>
                </div>

                {item.examTrap && (
                  <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-200 space-y-1">
                    <div className="font-semibold flex items-center gap-1.5 text-amber-900 dark:text-amber-300">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span>Exam Trap / Caution</span>
                    </div>
                    <p className="leading-relaxed opacity-90">{item.examTrap}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Model Examination Questions & Sample Answers */}
        <div className="space-y-4 pt-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Award className="w-4 h-4 text-purple-600" />
            Model Examination Questions & Rubrics
          </h3>

          <div className="space-y-4">
            {activeNote.modelQuestions.map((q, idx) => {
              const isOpen = openModelQuestions[idx];
              return (
                <div
                  key={idx}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
                >
                  <div
                    onClick={() => toggleModelAnswer(idx)}
                    className="p-5 flex items-start justify-between gap-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-blue-400">
                        <span>Question {idx + 1}</span>
                        <span aria-hidden="true">·</span>
                        <span>[{q.marks} Marks]</span>
                      </div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {q.question}
                      </p>
                    </div>
                    <button className="text-slate-400 p-1">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>

                  {isOpen && (
                    <div className="p-5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/30 space-y-4 text-xs">
                      <div className="space-y-1.5">
                        <span className="font-bold uppercase tracking-wider text-slate-500">
                          Model Examination Solution
                        </span>
                        <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 leading-relaxed font-mono whitespace-pre-line">
                          {q.modelAnswer}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <span className="font-bold uppercase tracking-wider text-slate-500">
                          Marking Scheme & Assessment Rubric
                        </span>
                        <ul className="space-y-1 text-slate-600 dark:text-slate-400">
                          {q.markingCriteria.map((crit, cIdx) => (
                            <li key={cIdx} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                              <span>{crit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
};
