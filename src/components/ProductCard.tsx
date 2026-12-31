import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { CATEGORY_LABELS, Product, formatINR, getStockMeta } from '../data/products';
import { useStore } from '../context/StoreContext';
import { RatingStars } from './RatingStars';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, isWishlisted, toggleWishlist } = useStore();
  const saved = isWishlisted(product.id);
  const stockMeta = getStockMeta(product.stock, product.stockCount);
  const isOut = product.stock === 'out-of-stock';

  return (
    <article className="glass-card group rounded-2xl overflow-hidden flex flex-col h-full">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#0A1120]">
        <Link
          to={`/product/${product.id}`}
          className="block w-full h-full"
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.image}
            alt={product.imageAlt}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          />
        </Link>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          className={`absolute top-3 right-3 h-9 w-9 rounded-full inline-flex items-center justify-center backdrop-blur-md border transition-colors cursor-pointer ${
            saved
              ? 'bg-cyan-500/20 border-cyan-400/60 text-cyan-300'
              : 'bg-[#080E1A]/70 border-slate-500/30 text-slate-200 hover:border-cyan-400/50 hover:text-white'
          }`}
        >
          <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
        </button>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>{CATEGORY_LABELS[product.category]}</span>
          <span className={stockMeta.className}>{stockMeta.label}</span>
        </div>

        <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-slate-900 dark:text-slate-100">
          <Link
            to={`/product/${product.id}`}
            className="hover:text-blue-600 dark:hover:text-cyan-300 transition-colors"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 line-clamp-2 flex-1">
          {product.shortDescription}
        </p>

        <div className="mt-4">
          <RatingStars rating={product.rating} reviewCount={product.reviewCount} />
        </div>

        <div className="mt-4 pt-4 border-t border-slate-200/80 dark:border-slate-700/45 flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2 min-w-0">
            <span className="font-display text-lg font-semibold text-slate-900 dark:text-white tabular-nums">
              {formatINR(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="text-xs text-slate-400 line-through tabular-nums">
                {formatINR(product.compareAtPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={isOut}
            onClick={() => addToCart(product.id, 1, false)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              isOut
                ? 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-500 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-500 dark:bg-cyan-400 dark:text-[#060A12] dark:hover:bg-cyan-300 cursor-pointer'
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isOut ? 'Sold out' : 'Add'}</span>
          </button>
        </div>
      </div>
    </article>
  );
};
