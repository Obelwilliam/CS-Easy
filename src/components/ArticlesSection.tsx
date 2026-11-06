import React, { useState } from 'react';
import { FileText, Clock, User, ArrowRight, ArrowLeft } from 'lucide-react';
import { ARTICLES } from '../data/articlesData';
import { Article } from '../types';

interface ArticlesSectionProps {
  initialArticleId?: string;
}

export const ArticlesSection: React.FC<ArticlesSectionProps> = ({ initialArticleId }) => {
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(initialArticleId || null);

  const activeArticle = ARTICLES.find((a) => a.id === selectedArticleId);

  if (activeArticle) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <button
          onClick={() => setSelectedArticleId(null)}
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Articles</span>
        </button>

        <article className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-10 space-y-6">
          <div className="space-y-3 pb-6 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-blue-600 dark:text-blue-400 capitalize">{activeArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>Published {activeArticle.date}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {activeArticle.title}
            </h1>
            <p className="text-xs text-slate-500 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" />
              <span>By {activeArticle.author}</span>
            </p>
          </div>

          <div className="space-y-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {activeArticle.content.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {/* Key Points */}
          <div className="p-5 rounded-xl bg-blue-50/60 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/50 space-y-2 mt-6">
            <h3 className="font-bold text-xs uppercase tracking-wider text-blue-900 dark:text-blue-300">
              Core Principles
            </h3>
            <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
              {activeArticle.keyPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Educational Computer Science Articles
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          In-depth essays explaining difficult technical concepts through clean analogies, history, and systems architecture.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {ARTICLES.map((art) => (
          <div
            key={art.id}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between hover:border-slate-300 dark:hover:border-slate-700 transition-all hover:shadow-xs group"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-blue-600 dark:text-blue-400 capitalize">{art.category}</span>
                <span aria-hidden="true">·</span>
                <span>{art.readTime}</span>
              </div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {art.title}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                {art.summary}
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-400">{art.author}</span>
              <button
                onClick={() => setSelectedArticleId(art.id)}
                className="flex items-center gap-1 font-semibold text-blue-600 dark:text-blue-400 hover:underline"
              >
                <span>Read Article</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
