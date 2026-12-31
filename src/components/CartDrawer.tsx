import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { FREE_SHIPPING_THRESHOLD, formatINR } from '../data/products';
import { QuantityStepper } from './QuantityStepper';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    closeCart,
    cartLines,
    cartCount,
    subtotal,
    shippingFee,
    total,
    freeShippingRemaining,
    updateQuantity,
    removeFromCart,
  } = useStore();

  useEffect(() => {
    if (!isCartOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isCartOpen, closeCart]);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeCart}
            className="absolute inset-0 bg-slate-950/65 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-md h-full flex flex-col bg-white dark:bg-[#0B1120] border-l border-slate-200 dark:border-slate-700/60 shadow-2xl"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-baseline gap-2">
                <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  Cart
                </h2>
                <span className="text-sm text-slate-500 dark:text-slate-400 tabular-nums">
                  {cartCount} {cartCount === 1 ? 'item' : 'items'}
                </span>
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="h-9 w-9 rounded-lg inline-flex items-center justify-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Close cart drawer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {cartLines.length > 0 && (
              <div className="px-6 py-3 bg-slate-50 dark:bg-[#0E1626] border-b border-slate-200/80 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
                {freeShippingRemaining === 0 ? (
                  <span>You unlocked free standard shipping across India.</span>
                ) : (
                  <span>
                    Add <strong className="font-semibold tabular-nums">{formatINR(freeShippingRemaining)}</strong> more for free shipping (over {formatINR(FREE_SHIPPING_THRESHOLD)}).
                  </span>
                )}
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cartLines.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="h-14 w-14 rounded-2xl bg-slate-100 dark:bg-slate-800/80 flex items-center justify-center text-slate-400 dark:text-slate-500 mb-4">
                    <ShoppingBag className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                    Your cart is empty
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 max-w-xs">
                    Browse headphones, wearables, smart lighting, and workspace gear.
                  </p>
                  <Link
                    to="/shop"
                    onClick={closeCart}
                    className="mt-6 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold bg-blue-600 text-white hover:bg-blue-500 dark:bg-cyan-400 dark:text-[#060A12] dark:hover:bg-cyan-300 transition-colors"
                  >
                    <span>Explore gadgets</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-slate-200 dark:divide-slate-800">
                  {cartLines.map(({ product, quantity, lineTotal }) => (
                    <li key={product.id} className="py-4 flex gap-4">
                      <Link
                        to={`/product/${product.id}`}
                        onClick={closeCart}
                        className="h-20 w-24 shrink-0 rounded-xl overflow-hidden bg-[#080E1A] border border-slate-200/70 dark:border-slate-700/40"
                      >
                        <img
                          src={product.image}
                          alt={product.imageAlt}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/product/${product.id}`}
                            onClick={closeCart}
                            className="font-display text-sm font-semibold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-cyan-300 transition-colors line-clamp-2"
                          >
                            {product.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id)}
                            className="p-1 text-slate-400 hover:text-rose-500 transition-colors cursor-pointer shrink-0"
                            aria-label={`Remove ${product.name}`}
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          {product.finish}
                        </p>
                        <div className="mt-3 flex items-center justify-between gap-2">
                          <QuantityStepper
                            value={quantity}
                            max={Math.min(product.stockCount || 10, 10)}
                            onChange={(next) => updateQuantity(product.id, next)}
                            label={`Quantity for ${product.name}`}
                            compact
                          />
                          <span className="font-display text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
                            {formatINR(lineTotal)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cartLines.length > 0 && (
              <div className="border-t border-slate-200 dark:border-slate-800 px-6 py-5 space-y-4 bg-white dark:bg-[#0B1120]">
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between text-slate-600 dark:text-slate-400">
                    <dt>Subtotal</dt>
                    <dd className="tabular-nums font-medium text-slate-900 dark:text-slate-100">
                      {formatINR(subtotal)}
                    </dd>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-400">
                    <dt>Shipping</dt>
                    <dd className="tabular-nums font-medium text-slate-900 dark:text-slate-100">
                      {shippingFee === 0 ? 'Free' : formatINR(shippingFee)}
                    </dd>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-slate-200 dark:border-slate-800 font-display text-base font-semibold text-slate-900 dark:text-white">
                    <dt>Total</dt>
                    <dd className="tabular-nums">{formatINR(total)}</dd>
                  </div>
                </dl>

                <div className="grid grid-cols-2 gap-3">
                  <Link
                    to="/cart"
                    onClick={closeCart}
                    className="inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
                  >
                    View cart
                  </Link>
                  <Link
                    to="/checkout"
                    onClick={closeCart}
                    className="inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold bg-blue-600 text-white hover:bg-blue-500 dark:bg-cyan-400 dark:text-[#060A12] dark:hover:bg-cyan-300 transition-colors whitespace-nowrap"
                  >
                    Checkout
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
