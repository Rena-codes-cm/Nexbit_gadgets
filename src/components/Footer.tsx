import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-white/70 dark:bg-[#05080F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2 md:col-span-1">
            <Link
              to="/"
              className="font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white"
            >
              Nexbit
            </Link>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 max-w-xs leading-relaxed">
              Thoughtful everyday hardware built for quieter audio, clearer desks, and dependable daily carry.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              Shop
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/shop" className="hover:text-blue-600 dark:hover:text-cyan-300 transition-colors">
                  All Gadgets
                </Link>
              </li>
              <li>
                <Link to="/shop?category=audio" className="hover:text-blue-600 dark:hover:text-cyan-300 transition-colors">
                  Audio
                </Link>
              </li>
              <li>
                <Link to="/shop?category=wearables" className="hover:text-blue-600 dark:hover:text-cyan-300 transition-colors">
                  Wearables
                </Link>
              </li>
              <li>
                <Link to="/shop?category=smart-home" className="hover:text-blue-600 dark:hover:text-cyan-300 transition-colors">
                  Smart Home
                </Link>
              </li>
              <li>
                <Link to="/shop?category=accessories" className="hover:text-blue-600 dark:hover:text-cyan-300 transition-colors">
                  Accessories
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/about" className="hover:text-blue-600 dark:hover:text-cyan-300 transition-colors">
                  About Nexbit
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-600 dark:hover:text-cyan-300 transition-colors">
                  Contact &amp; Support
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-blue-600 dark:hover:text-cyan-300 transition-colors">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-blue-600 dark:hover:text-cyan-300 transition-colors">
                  Shopping Cart
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              Customer Care
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>Free shipping above ₹4,999</li>
              <li>14-day return window</li>
              <li>Up to 2-year hardware warranty</li>
              <li>support@nexbit.example</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} Nexbit Hardware Pvt. Ltd. All rights reserved.</p>
          <p>Static demo storefront · Prices in Indian Rupees (₹)</p>
        </div>
      </div>
    </footer>
  );
};
