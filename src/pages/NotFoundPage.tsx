import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 text-center space-y-6">
      <p className="font-display text-sm font-semibold text-blue-600 dark:text-cyan-300 tabular-nums">
        Error 404
      </p>
      <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-950 dark:text-white">
        Page not found
      </h1>
      <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-md mx-auto">
        The link you followed may be outdated or the page has moved. Head back to the storefront to continue browsing.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold bg-blue-600 text-white hover:bg-blue-500 dark:bg-cyan-400 dark:text-[#060A12] dark:hover:bg-cyan-300 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to home</span>
        </Link>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          Browse shop
        </Link>
      </div>
    </div>
  );
};
