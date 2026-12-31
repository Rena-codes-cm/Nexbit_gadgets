import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Heart, ShieldCheck, ShoppingBag, Truck } from 'lucide-react';
import {
  CATEGORY_LABELS,
  FREE_SHIPPING_THRESHOLD,
  PRODUCTS,
  formatINR,
  getStockMeta,
} from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductGallery } from '../components/ProductGallery';
import { QuantityStepper } from '../components/QuantityStepper';
import { RatingStars } from '../components/RatingStars';
import { ProductCard } from '../components/ProductCard';

export const ProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart, isWishlisted, toggleWishlist } = useStore();
  const product = PRODUCTS.find((item) => item.id === id);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [id]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white">
          Product not found
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
          That gadget may have moved or is no longer available in our current catalogue.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold bg-blue-600 text-white hover:bg-blue-500 dark:bg-cyan-400 dark:text-[#060A12] dark:hover:bg-cyan-300 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to shop
        </Link>
      </div>
    );
  }

  const saved = isWishlisted(product.id);
  const stockMeta = getStockMeta(product.stock, product.stockCount);
  const isOut = product.stock === 'out-of-stock';
  const maxQty = Math.min(product.stockCount || 1, 10);

  const related = PRODUCTS.filter(
    (item) => item.id !== product.id && item.category === product.category,
  ).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <Link to="/" className="hover:text-blue-600 dark:hover:text-cyan-300 transition-colors">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link to="/shop" className="hover:text-blue-600 dark:hover:text-cyan-300 transition-colors">
          Shop
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          to={`/shop?category=${product.category}`}
          className="hover:text-blue-600 dark:hover:text-cyan-300 transition-colors"
        >
          {CATEGORY_LABELS[product.category]}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-slate-800 dark:text-slate-200">{product.name}</span>
      </nav>

      {/* Main PDP grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-6 lg:sticky lg:top-24">
          <ProductGallery product={product} />
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>{CATEGORY_LABELS[product.category]}</span>
              <span aria-hidden="true">·</span>
              <span>{product.finish}</span>
              <span aria-hidden="true">·</span>
              <span className={stockMeta.className}>{stockMeta.label}</span>
            </div>

            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
              {product.name}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-4">
              <RatingStars rating={product.rating} reviewCount={product.reviewCount} size="md" />
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Warranty: {product.warranty}
              </span>
            </div>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="font-display text-3xl font-bold text-slate-950 dark:text-white tabular-nums">
              {formatINR(product.price)}
            </span>
            {product.compareAtPrice && (
              <>
                <span className="text-base text-slate-400 line-through tabular-nums">
                  {formatINR(product.compareAtPrice)}
                </span>
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                  Save {formatINR(product.compareAtPrice - product.price)}
                </span>
              </>
            )}
          </div>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {product.description}
          </p>

          <ul className="space-y-2.5 pt-2">
            {product.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
              >
                <Check
                  className="h-4 w-4 text-blue-600 dark:text-cyan-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          {/* Purchase Controls */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              {!isOut && (
                <QuantityStepper
                  value={quantity}
                  max={maxQty}
                  onChange={setQuantity}
                  label="Select quantity"
                />
              )}

              <button
                type="button"
                disabled={isOut}
                onClick={() => addToCart(product.id, quantity, true)}
                className={`flex-1 min-w-[180px] h-11 inline-flex items-center justify-center gap-2 rounded-lg px-6 text-sm font-semibold transition-colors ${
                  isOut
                    ? 'bg-slate-200 dark:bg-slate-800 text-slate-500 cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-500 dark:bg-cyan-400 dark:text-[#060A12] dark:hover:bg-cyan-300 cursor-pointer'
                }`}
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>{isOut ? 'Currently out of stock' : 'Add to cart'}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                aria-pressed={saved}
                className={`h-11 w-11 rounded-lg border inline-flex items-center justify-center transition-colors cursor-pointer ${
                  saved
                    ? 'border-cyan-500 bg-cyan-500/15 text-cyan-600 dark:text-cyan-300'
                    : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-slate-500'
                }`}
              >
                <Heart className={`h-5 w-5 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600 dark:text-slate-400 pt-1">
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-blue-600 dark:text-cyan-400 shrink-0" aria-hidden="true" />
                <span>Free delivery over {formatINR(FREE_SHIPPING_THRESHOLD)}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-blue-600 dark:text-cyan-400 shrink-0" aria-hidden="true" />
                <span>{product.warranty} direct Nexbit warranty</span>
              </div>
            </div>
          </div>

          {/* Specifications table */}
          <div className="pt-6">
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-4">
              Specifications
            </h2>
            <dl className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800 text-sm">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                >
                  <dt className="text-slate-500 dark:text-slate-400">{spec.label}</dt>
                  <dd className="font-medium text-slate-900 dark:text-slate-100 tabular-nums sm:text-right">
                    {spec.value}
                  </dd>
                </div>
              ))}
              <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <dt className="text-slate-500 dark:text-slate-400">Dimensions</dt>
                <dd className="font-medium text-slate-900 dark:text-slate-100 tabular-nums sm:text-right">
                  {product.dimensions}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section className="mt-20 pt-12 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-end justify-between gap-4 mb-8">
            <h2 className="font-display text-2xl font-bold text-slate-950 dark:text-white">
              Related in {CATEGORY_LABELS[product.category]}
            </h2>
            <Link
              to={`/shop?category=${product.category}`}
              className="text-sm font-semibold text-blue-600 dark:text-cyan-300 hover:underline whitespace-nowrap"
            >
              View all
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
