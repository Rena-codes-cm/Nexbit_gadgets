import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export const WishlistPage: React.FC = () => {
  const { wishlistProducts } = useStore();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <header className="mb-10">
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
          Wishlist
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 tabular-nums">
          {wishlistProducts.length}{' '}
          {wishlistProducts.length === 1 ? 'saved gadget' : 'saved gadgets'} stored on this device.
        </p>
      </header>

      {wishlistProducts.length === 0 ? (
        <div className="glass-panel rounded-2xl p-12 sm:p-16 text-center">
          <div className="h-14 w-14 rounded-2xl bg-slate-100 dark:bg-slate-800/80 mx-auto flex items-center justify-center text-slate-400 dark:text-slate-500 mb-4">
            <Heart className="h-7 w-7" aria-hidden="true" />
          </div>
          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
            Your wishlist is empty
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
            Tap the heart icon on any gadget to save it for later comparison or purchase.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold bg-blue-600 text-white hover:bg-blue-500 dark:bg-cyan-400 dark:text-[#060A12] dark:hover:bg-cyan-300 transition-colors"
          >
            <span>Explore catalogue</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlistProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
