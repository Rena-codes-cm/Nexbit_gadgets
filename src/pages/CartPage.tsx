import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { FREE_SHIPPING_THRESHOLD, formatINR } from '../data/products';
import { QuantityStepper } from '../components/QuantityStepper';

export const CartPage: React.FC = () => {
  const {
    cartLines,
    cartCount,
    subtotal,
    shippingFee,
    total,
    freeShippingRemaining,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
            Shopping cart
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 tabular-nums">
            {cartCount} {cartCount === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        {cartLines.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="text-xs font-semibold text-slate-500 hover:text-rose-500 dark:text-slate-400 dark:hover:text-rose-400 transition-colors cursor-pointer"
          >
            Clear cart
          </button>
        )}
      </div>

      {cartLines.length === 0 ? (
        <div className="glass-panel rounded-2xl p-12 sm:p-16 text-center">
          <div className="h-14 w-14 rounded-2xl bg-slate-100 dark:bg-slate-800/80 mx-auto flex items-center justify-center text-slate-400 dark:text-slate-500 mb-4">
            <ShoppingBag className="h-7 w-7" aria-hidden="true" />
          </div>
          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
            Nothing in your cart yet
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
            Add headphones, wearables, smart lighting, or workspace accessories to review totals here.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold bg-blue-600 text-white hover:bg-blue-500 dark:bg-cyan-400 dark:text-[#060A12] dark:hover:bg-cyan-300 transition-colors"
          >
            <span>Browse gadgets</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-8 glass-panel rounded-2xl divide-y divide-slate-200 dark:divide-slate-800">
            {cartLines.map(({ product, quantity, lineTotal }) => (
              <div
                key={product.id}
                className="p-5 sm:p-6 flex flex-col sm:flex-row gap-5 sm:items-center"
              >
                <Link
                  to={`/product/${product.id}`}
                  className="w-full sm:w-32 aspect-[4/3] shrink-0 rounded-xl overflow-hidden bg-[#080E1A] border border-slate-200/70 dark:border-slate-700/40"
                >
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                        <Link
                          to={`/product/${product.id}`}
                          className="hover:text-blue-600 dark:hover:text-cyan-300 transition-colors"
                        >
                          {product.name}
                        </Link>
                      </h2>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {product.finish} · {formatINR(product.price)} each
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id)}
                      className="p-2 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
                      aria-label={`Remove ${product.name} from cart`}
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-4">
                    <QuantityStepper
                      value={quantity}
                      max={Math.min(product.stockCount || 10, 10)}
                      onChange={(next) => updateQuantity(product.id, next)}
                      label={`Quantity for ${product.name}`}
                    />
                    <span className="font-display text-lg font-semibold text-slate-900 dark:text-white tabular-nums">
                      {formatINR(lineTotal)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-24 glass-panel rounded-2xl p-6 space-y-5">
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              Order summary
            </h2>

            <div className="text-xs text-slate-600 dark:text-slate-300 bg-slate-100/80 dark:bg-[#080E1A] rounded-xl px-4 py-3">
              {freeShippingRemaining === 0 ? (
                <span>Eligible for free standard delivery across India.</span>
              ) : (
                <span>
                  Add <strong className="tabular-nums font-semibold">{formatINR(freeShippingRemaining)}</strong> more for free shipping (orders over {formatINR(FREE_SHIPPING_THRESHOLD)}).
                </span>
              )}
            </div>

            <dl className="space-y-3 text-sm">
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
              <div className="flex justify-between pt-3 border-t border-slate-200 dark:border-slate-800 font-display text-lg font-semibold text-slate-950 dark:text-white">
                <dt>Total (incl. GST)</dt>
                <dd className="tabular-nums">{formatINR(total)}</dd>
              </div>
            </dl>

            <Link
              to="/checkout"
              className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-500 dark:bg-cyan-400 dark:text-[#060A12] dark:hover:bg-cyan-300 transition-colors"
            >
              <span>Proceed to checkout</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              to="/shop"
              className="block text-center text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors"
            >
              Continue shopping
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
};
