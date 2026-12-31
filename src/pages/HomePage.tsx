import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BatteryCharging, ShieldCheck, Truck, Wrench } from 'lucide-react';
import { CATEGORIES, PRODUCTS, formatINR } from '../data/products';
import { ProductCard } from '../components/ProductCard';

const WHY_NEXBIT = [
  {
    icon: ShieldCheck,
    title: 'Two-year hardware care',
    description:
      'Every flagship audio, smart lighting, and desktop accessory is backed by direct replacement support across India.',
  },
  {
    icon: Truck,
    title: 'Fast doorstep dispatch',
    description:
      'Orders above ₹4,999 ship free in protective recyclable packaging with live courier updates.',
  },
  {
    icon: BatteryCharging,
    title: 'Built for multi-day power',
    description:
      'Efficient GaN adapters, low-drain wearables, and USB-C everywhere reduce cable clutter at home and on the move.',
  },
  {
    icon: Wrench,
    title: 'Repairable by design',
    description:
      'Replaceable ear cushions, braided cables, and modular keycaps keep hardware on your desk longer.',
  },
];

export const HomePage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState('');

  const trendingProducts = PRODUCTS.filter((p) => p.trending).slice(0, 6);
  const heroFeatured = PRODUCTS[0];

  const handleSubscribe = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="relative overflow-x-clip">
      {/* Subtle ambient glow backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[520px] rounded-full bg-blue-500/12 dark:bg-cyan-500/10 blur-[110px]"
      />

      {/* Hero Section */}
      <section className="relative border-b border-slate-200/80 dark:border-slate-800/80 bg-grid-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <p className="text-sm font-medium text-blue-600 dark:text-cyan-300">
                Everyday productivity hardware
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.08] text-slate-950 dark:text-white">
                Calm, capable tech for sharper focus.
              </h1>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
                Nexbit designs minimal audio gear, all-day wearables, smart lighting, and desk accessories engineered to work quietly together.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold bg-blue-600 text-white hover:bg-blue-500 dark:bg-cyan-400 dark:text-[#060A12] dark:hover:bg-cyan-300 transition-colors whitespace-nowrap"
                >
                  <span>Shop all gadgets</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to={`/product/${heroFeatured.id}`}
                  className="inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-200/60 dark:hover:bg-slate-800/70 transition-colors whitespace-nowrap"
                >
                  <span>Explore Pulse ANC Pro</span>
                </Link>
              </div>
              <dl className="pt-4 grid grid-cols-3 gap-6 max-w-md border-t border-slate-200/80 dark:border-slate-800">
                <div>
                  <dt className="text-xs text-slate-500 dark:text-slate-400">Catalogue</dt>
                  <dd className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-white tabular-nums">
                    16 items
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500 dark:text-slate-400">Free shipping</dt>
                  <dd className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-white tabular-nums">
                    Over ₹4,999
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500 dark:text-slate-400">Support</dt>
                  <dd className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-white tabular-nums">
                    2-yr care
                  </dd>
                </div>
              </dl>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <Link
                to={`/product/${heroFeatured.id}`}
                className="block glass-card rounded-3xl overflow-hidden group"
              >
                <div className="aspect-[4/3] bg-[#080E1A] overflow-hidden">
                  <img
                    src={heroFeatured.image}
                    alt={heroFeatured.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Flagship release · {heroFeatured.finish}
                    </p>
                    <h2 className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-white">
                      {heroFeatured.name}
                    </h2>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-display text-xl font-semibold text-blue-600 dark:text-cyan-300 tabular-nums">
                      {formatINR(heroFeatured.price)}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      48 h ANC battery
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              Browse by category
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Four focused lines built to pair seamlessly across your desk and commute.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-cyan-300 hover:underline whitespace-nowrap"
          >
            <span>View entire catalogue</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              to={`/shop?category=${category.id}`}
              className="glass-card rounded-2xl overflow-hidden group flex flex-col"
            >
              <div className="aspect-[4/3] bg-[#080E1A] overflow-hidden">
                <img
                  src={category.image}
                  alt={category.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.05]"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors">
                  {category.name}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
                  {category.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-cyan-300">
                  Shop {category.name}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              Trending now
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Our most-chosen tools for hybrid work, travel, and clearer sound.
            </p>
          </div>
          <Link
            to="/shop?sort=rating-desc"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-cyan-300 hover:underline whitespace-nowrap"
          >
            <span>See top rated</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Why Nexbit */}
      <section className="border-y border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-[#080E1B] mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              Why Nexbit
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              Hardware should stay out of your way. We focus on solid materials, sensible battery life, and dependable support over flashy specs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {WHY_NEXBIT.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="space-y-3">
                  <div className="h-11 w-11 rounded-xl bg-blue-600/10 dark:bg-cyan-400/10 text-blue-600 dark:text-cyan-300 flex items-center justify-center">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="glass-panel rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              Product drops, never clutter
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              One short note each month when we ship new hardware, firmware updates, or desk setup guides.
            </p>
          </div>

          <form onSubmit={handleSubscribe} noValidate className="w-full max-w-md space-y-2">
            {subscribed ? (
              <div
                className="rounded-xl px-4 py-3.5 text-sm font-medium bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300"
                role="status"
              >
                Thanks for joining. You will receive our next monthly dispatch.
              </div>
            ) : (
              <>
                <div className="flex flex-col sm:flex-row gap-3">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (emailError) setEmailError('');
                    }}
                    placeholder="you@domain.com"
                    className="flex-1 h-11 rounded-lg px-4 text-sm bg-white dark:bg-[#080E1A] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400"
                  />
                  <button
                    type="submit"
                    className="h-11 px-6 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-500 dark:bg-cyan-400 dark:text-[#060A12] dark:hover:bg-cyan-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Subscribe
                  </button>
                </div>
                {emailError && (
                  <p className="text-xs text-rose-600 dark:text-rose-400" role="alert">
                    {emailError}
                  </p>
                )}
              </>
            )}
          </form>
        </div>
      </section>
    </div>
  );
};
