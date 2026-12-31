import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Cpu, Leaf } from 'lucide-react';

const PRINCIPLES = [
  {
    icon: Compass,
    title: 'Focused feature sets',
    description:
      'Instead of cramming unused modes into every chip, we tune the features people reach for daily: clean microphones, steady connectivity, and calm optics.',
  },
  {
    icon: Cpu,
    title: 'Longevity over hype',
    description:
      'We publish honest battery numbers, use standard USB-C charging across the lineup, and ship modular accessories that outlast a single upgrade cycle.',
  },
  {
    icon: Leaf,
    title: 'Low-waste packaging',
    description:
      'Every Nexbit box uses unbleached moulded pulp trays and soy-ink printing — zero blister plastics or disposable foam.',
  },
];

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 space-y-16">
      <header className="max-w-3xl space-y-5">
        <p className="text-sm font-medium text-blue-600 dark:text-cyan-300">
          About Nexbit
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-950 dark:text-white leading-[1.1]">
          Hardware built to help you do uninterrupted work.
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          Started by industrial designers and audio engineers in Bengaluru, Nexbit creates everyday electronics that feel cohesive on a desk and dependable inside a backpack. From noise-cancelling headphones to glare-free screen lighting, each product is designed around quiet utility.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {PRINCIPLES.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="glass-panel rounded-2xl p-7 space-y-4">
              <div className="h-11 w-11 rounded-xl bg-blue-600/10 dark:bg-cyan-400/10 text-blue-600 dark:text-cyan-300 flex items-center justify-center">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-semibold text-slate-950 dark:text-white">
                {item.title}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          );
        })}
      </section>

      <section className="glass-panel rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="grid grid-cols-3 gap-6 sm:gap-10">
          <div>
            <p className="font-display text-3xl font-bold text-slate-950 dark:text-white tabular-nums">
              16
            </p>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Curated hardware tools
            </p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold text-slate-950 dark:text-white tabular-nums">
              2 yrs
            </p>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Flagship care warranty
            </p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold text-slate-950 dark:text-white tabular-nums">
              14 days
            </p>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Simple return window
            </p>
          </div>
        </div>

        <Link
          to="/shop"
          className="inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold bg-blue-600 text-white hover:bg-blue-500 dark:bg-cyan-400 dark:text-[#060A12] dark:hover:bg-cyan-300 transition-colors whitespace-nowrap shrink-0"
        >
          <span>Explore the lineup</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
};
