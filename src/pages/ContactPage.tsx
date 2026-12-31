import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin } from 'lucide-react';

interface ContactFormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

const INITIAL_CONTACT: ContactFormState = {
  name: '',
  email: '',
  topic: 'Product question',
  message: '',
};

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState<ContactFormState>(INITIAL_CONTACT);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (form.name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.message.trim().length < 10) {
      setError('Please include a brief message (at least 10 characters).');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <header className="max-w-2xl mb-12">
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
          Contact &amp; support
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
          Have a compatibility question, bulk workspace request, or warranty inquiry? Send a note below.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8">
          {submitted ? (
            <div className="py-10 text-center space-y-4">
              <div className="h-12 w-12 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="font-display text-2xl font-semibold text-slate-950 dark:text-white">
                Message received (demo)
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                Thanks, {form.name}. This static site does not send emails, so your message stayed safely in your browser.
              </p>
              <button
                type="button"
                onClick={() => {
                  setForm(INITIAL_CONTACT);
                  setSubmitted(false);
                }}
                className="mt-2 inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Priya Menon"
                    className="w-full h-11 rounded-lg px-3.5 text-sm bg-white dark:bg-[#080E1A] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="priya@example.com"
                    className="w-full h-11 rounded-lg px-3.5 text-sm bg-white dark:bg-[#080E1A] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={form.topic}
                  onChange={(e) => setForm((prev) => ({ ...prev, topic: e.target.value }))}
                  className="w-full h-11 rounded-lg px-3.5 text-sm bg-white dark:bg-[#080E1A] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                >
                  <option>Product question</option>
                  <option>Order &amp; shipping</option>
                  <option>Warranty &amp; returns</option>
                  <option>Team / corporate orders</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                  placeholder="Tell us how we can help..."
                  className="w-full rounded-lg px-3.5 py-3 text-sm bg-white dark:bg-[#080E1A] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              {error && (
                <p className="text-xs text-rose-600 dark:text-rose-400" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="h-11 px-6 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-500 dark:bg-cyan-400 dark:text-[#060A12] dark:hover:bg-cyan-300 transition-colors cursor-pointer"
              >
                Send message
              </button>
            </form>
          )}
        </div>

        <aside className="lg:col-span-5 space-y-5">
          <div className="glass-panel rounded-2xl p-6 space-y-5">
            <h2 className="font-display text-lg font-semibold text-slate-950 dark:text-white">
              Direct channels
            </h2>
            <div className="flex items-start gap-3 text-sm">
              <Mail className="h-5 w-5 text-blue-600 dark:text-cyan-400 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-medium text-slate-900 dark:text-white">Email</p>
                <p className="text-slate-600 dark:text-slate-400">support@nexbit.example</p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-sm">
              <MapPin className="h-5 w-5 text-blue-600 dark:text-cyan-400 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-medium text-slate-900 dark:text-white">Design Studio</p>
                <p className="text-slate-600 dark:text-slate-400">
                  12th Main, Indiranagar, Bengaluru 560038, India
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-sm">
              <Clock className="h-5 w-5 text-blue-600 dark:text-cyan-400 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-medium text-slate-900 dark:text-white">Support Hours</p>
                <p className="text-slate-600 dark:text-slate-400">
                  Monday – Saturday, 9:30 AM – 6:30 PM IST
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
