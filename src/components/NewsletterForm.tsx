'use client';

import React, { useState } from 'react';
import { subscribeNewsletter } from '@/lib/db';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setStatus(null);

    const res = await subscribeNewsletter(email);
    setLoading(false);

    if (res.success) {
      setStatus({ type: 'success', message: 'Thank you for subscribing! We will keep you updated.' });
      setEmail('');
    } else {
      setStatus({ type: 'error', message: res.error || 'Failed to subscribe. Please try again.' });
    }
  };

  return (
    <section className="py-xl bg-primary text-on-primary">
      <div className="px-gutter max-w-container-max mx-auto text-center">
        <h2 className="font-display text-headline-lg font-bold mb-md">
          Ready to make a difference?
        </h2>
        <p className="font-body text-body-lg mb-lg max-w-2xl mx-auto opacity-90">
          Join the largest youth movement in the country and be the change you want to see. Together, we can build a better tomorrow.
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row justify-center gap-md max-w-[576px] mx-auto">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-white/10 border border-white/20 rounded-lg px-lg py-md focus:outline-none focus:ring-2 focus:ring-on-primary placeholder:text-white/60 text-white min-w-[300px]"
            placeholder="Enter your email"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-on-primary text-primary px-lg py-md rounded-lg font-bold hover:bg-surface-container-low transition-all active:scale-95 disabled:opacity-70"
          >
            {loading ? 'Subscribing...' : 'Get Updates'}
          </button>
        </form>

        {status && (
          <p className={`mt-md font-mono text-sm font-semibold ${status.type === 'success' ? 'text-white' : 'text-yellow-300'}`}>
            {status.message}
          </p>
        )}
      </div>
    </section>
  );
}
