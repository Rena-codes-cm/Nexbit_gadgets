import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Info, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/products';

type DemoMethod = 'demo-upi' | 'demo-cod' | 'demo-bank';

interface AddressForm {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  city: string;
  state: string;
  postalCode: string;
}

type FormErrors = Partial<Record<keyof AddressForm, string>>;

interface ConfirmedOrder {
  orderId: string;
  customerName: string;
  email: string;
  addressSummary: string;
  methodLabel: string;
  itemCount: number;
  total: number;
}

const DEMO_METHODS: Array<{ id: DemoMethod; title: string; subtitle: string }> = [
  {
    id: 'demo-upi',
    title: 'Demo Instant UPI Simulation',
    subtitle: 'Simulates an approved instant payment with zero real transaction.',
  },
  {
    id: 'demo-cod',
    title: 'Demo Cash on Delivery',
    subtitle: 'Simulates a pay-at-doorstep order confirmation.',
  },
  {
    id: 'demo-bank',
    title: 'Demo Bank Transfer Preview',
    subtitle: 'Simulates a completed bank transfer confirmation.',
  },
];

const INITIAL_FORM: AddressForm = {
  fullName: '',
  email: '',
  phone: '',
  addressLine1: '',
  city: '',
  state: '',
  postalCode: '',
};

const INDIAN_STATES = [
  'Andhra Pradesh',
  'Assam',
  'Bihar',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'West Bengal',
];

export const CheckoutPage: React.FC = () => {
  const { cartLines, cartCount, subtotal, shippingFee, total, clearCart } = useStore();
  const [form, setForm] = useState<AddressForm>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [demoMethod, setDemoMethod] = useState<DemoMethod>('demo-upi');
  const [confirmed, setConfirmed] = useState<ConfirmedOrder | null>(null);

  const updateField = (key: keyof AddressForm, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.fullName.trim().length < 2) next.fullName = 'Enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length !== 10) next.phone = 'Enter a 10-digit mobile number.';
    if (form.addressLine1.trim().length < 6) next.addressLine1 = 'Enter your street address.';
    if (form.city.trim().length < 2) next.city = 'Enter your city.';
    if (!form.state) next.state = 'Select your state.';
    if (!/^\d{6}$/.test(form.postalCode.trim())) next.postalCode = 'Enter a 6-digit PIN code.';
    return next;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const method = DEMO_METHODS.find((m) => m.id === demoMethod) ?? DEMO_METHODS[0];
    const orderNumber = `NX-${Math.floor(100000 + Math.random() * 900000)}`;

    setConfirmed({
      orderId: orderNumber,
      customerName: form.fullName.trim(),
      email: form.email.trim(),
      addressSummary: `${form.addressLine1.trim()}, ${form.city.trim()}, ${form.state} ${form.postalCode.trim()}`,
      methodLabel: method.title,
      itemCount: cartCount,
      total,
    });
    clearCart();
  };

  if (confirmed) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="glass-panel rounded-3xl p-8 sm:p-12 text-center space-y-6">
          <div className="h-14 w-14 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
            <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold text-blue-600 dark:text-cyan-300">
              Demo order confirmed
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold text-slate-950 dark:text-white">
              Order {confirmed.orderId}
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Thank you, {confirmed.customerName}. This was a simulated checkout — no money was charged and no order was sent to a server.
            </p>
          </div>

          <dl className="text-left text-sm divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500 dark:text-slate-400">Email</dt>
              <dd className="font-medium text-slate-900 dark:text-slate-100 text-right">{confirmed.email}</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500 dark:text-slate-400 shrink-0">Delivery address</dt>
              <dd className="font-medium text-slate-900 dark:text-slate-100 text-right">{confirmed.addressSummary}</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500 dark:text-slate-400">Payment mode</dt>
              <dd className="font-medium text-slate-900 dark:text-slate-100 text-right">{confirmed.methodLabel}</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500 dark:text-slate-400">Total ({confirmed.itemCount} items)</dt>
              <dd className="font-display font-semibold text-slate-950 dark:text-white tabular-nums">
                {formatINR(confirmed.total)}
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold bg-blue-600 text-white hover:bg-blue-500 dark:bg-cyan-400 dark:text-[#060A12] dark:hover:bg-cyan-300 transition-colors"
            >
              <span>Continue shopping</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Return home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cartLines.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="h-14 w-14 rounded-2xl bg-slate-100 dark:bg-slate-800 mx-auto flex items-center justify-center text-slate-400 mb-4">
          <ShoppingBag className="h-7 w-7" aria-hidden="true" />
        </div>
        <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white">
          Your cart is empty
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Add at least one gadget before proceeding to checkout.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold bg-blue-600 text-white hover:bg-blue-500 dark:bg-cyan-400 dark:text-[#060A12] dark:hover:bg-cyan-300 transition-colors"
        >
          Shop gadgets
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="max-w-2xl mb-10">
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
          Checkout
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Complete your shipping details and preview the order confirmation using the demo payment step below.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
      >
        <div className="lg:col-span-8 space-y-8">
          {/* Shipping Address */}
          <section className="glass-panel rounded-2xl p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-xl font-semibold text-slate-950 dark:text-white">
              1. Shipping address
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label htmlFor="fullName" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Full name
                </label>
                <input
                  id="fullName"
                  type="text"
                  autoComplete="name"
                  value={form.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  className="w-full h-11 rounded-lg px-3.5 text-sm bg-white dark:bg-[#080E1A] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  placeholder="Aarav Nair"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  className="w-full h-11 rounded-lg px-3.5 text-sm bg-white dark:bg-[#080E1A] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  placeholder="aarav@example.com"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Mobile number (10 digits)
                </label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  className="w-full h-11 rounded-lg px-3.5 text-sm bg-white dark:bg-[#080E1A] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white tabular-nums"
                  placeholder="9876543210"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.phone}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="addressLine1" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Street address
                </label>
                <input
                  id="addressLine1"
                  type="text"
                  autoComplete="street-address"
                  value={form.addressLine1}
                  onChange={(e) => updateField('addressLine1', e.target.value)}
                  className="w-full h-11 rounded-lg px-3.5 text-sm bg-white dark:bg-[#080E1A] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  placeholder="42 Indiranagar 100 Feet Road, Flat 3B"
                />
                {errors.addressLine1 && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.addressLine1}</p>
                )}
              </div>

              <div>
                <label htmlFor="city" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  City
                </label>
                <input
                  id="city"
                  type="text"
                  autoComplete="address-level2"
                  value={form.city}
                  onChange={(e) => updateField('city', e.target.value)}
                  className="w-full h-11 rounded-lg px-3.5 text-sm bg-white dark:bg-[#080E1A] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  placeholder="Bengaluru"
                />
                {errors.city && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.city}</p>
                )}
              </div>

              <div>
                <label htmlFor="state" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  State
                </label>
                <select
                  id="state"
                  value={form.state}
                  onChange={(e) => updateField('state', e.target.value)}
                  className="w-full h-11 rounded-lg px-3.5 text-sm bg-white dark:bg-[#080E1A] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                >
                  <option value="">Select state</option>
                  {INDIAN_STATES.map((stateName) => (
                    <option key={stateName} value={stateName}>
                      {stateName}
                    </option>
                  ))}
                </select>
                {errors.state && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.state}</p>
                )}
              </div>

              <div>
                <label htmlFor="postalCode" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  PIN code
                </label>
                <input
                  id="postalCode"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  autoComplete="postal-code"
                  value={form.postalCode}
                  onChange={(e) => updateField('postalCode', e.target.value.replace(/\D/g, ''))}
                  className="w-full h-11 rounded-lg px-3.5 text-sm bg-white dark:bg-[#080E1A] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white tabular-nums"
                  placeholder="560038"
                />
                {errors.postalCode && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.postalCode}</p>
                )}
              </div>
            </div>
          </section>

          {/* Clearly Labelled Demo Payment Step */}
          <section className="glass-panel rounded-2xl p-6 sm:p-8 space-y-5">
            <div>
              <h2 className="font-display text-xl font-semibold text-slate-950 dark:text-white">
                2. Demo payment step
              </h2>
              <div className="mt-3 flex items-start gap-2.5 rounded-xl px-4 py-3 text-xs sm:text-sm bg-blue-500/10 border border-blue-500/25 text-blue-800 dark:bg-cyan-400/10 dark:border-cyan-400/25 dark:text-cyan-200">
                <Info className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  This storefront is a static frontend demo. No card details, banking credentials, or real payments are collected here.
                </span>
              </div>
            </div>

            <fieldset className="space-y-3">
              <legend className="sr-only">Select a simulated payment option</legend>
              {DEMO_METHODS.map((method) => {
                const selected = demoMethod === method.id;
                return (
                  <label
                    key={method.id}
                    className={`flex items-start gap-3.5 rounded-xl border p-4 cursor-pointer transition-colors ${
                      selected
                        ? 'border-blue-500 bg-blue-500/5 dark:border-cyan-400 dark:bg-cyan-400/5'
                        : 'border-slate-200 dark:border-slate-700/60 hover:border-slate-400 dark:hover:border-slate-500'
                    }`}
                  >
                    <input
                      type="radio"
                      name="demoPaymentMethod"
                      value={method.id}
                      checked={selected}
                      onChange={() => setDemoMethod(method.id)}
                      className="mt-1 accent-blue-600 dark:accent-cyan-400"
                    />
                    <span>
                      <span className="block font-display text-sm font-semibold text-slate-900 dark:text-white">
                        {method.title}
                      </span>
                      <span className="block text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                        {method.subtitle}
                      </span>
                    </span>
                  </label>
                );
              })}
            </fieldset>
          </section>
        </div>

        {/* Order Review */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 glass-panel rounded-2xl p-6 space-y-5">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            Order review ({cartCount})
          </h2>

          <ul className="divide-y divide-slate-200 dark:divide-slate-800 max-h-72 overflow-y-auto">
            {cartLines.map(({ product, quantity, lineTotal }) => (
              <li key={product.id} className="py-3 flex items-center gap-3 text-sm">
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  className="h-12 w-16 rounded-lg object-cover bg-[#080E1A] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-900 dark:text-white truncate">
                    {product.name}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    Qty {quantity}
                  </p>
                </div>
                <span className="font-medium text-slate-900 dark:text-slate-100 tabular-nums shrink-0">
                  {formatINR(lineTotal)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="space-y-2.5 text-sm border-t border-slate-200 dark:border-slate-800 pt-4">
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
            <div className="flex justify-between pt-2.5 border-t border-slate-200 dark:border-slate-800 font-display text-lg font-semibold text-slate-950 dark:text-white">
              <dt>Total</dt>
              <dd className="tabular-nums">{formatINR(total)}</dd>
            </div>
          </dl>

          <button
            type="submit"
            className="w-full h-11 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-500 dark:bg-cyan-400 dark:text-[#060A12] dark:hover:bg-cyan-300 transition-colors cursor-pointer"
          >
            Place demo order
          </button>

          <Link
            to="/cart"
            className="block text-center text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors"
          >
            Edit cart
          </Link>
        </aside>
      </form>
    </div>
  );
};
