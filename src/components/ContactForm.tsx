'use client';

import React, { useState } from 'react';
import { submitContactMessage } from '@/lib/db';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const res = await submitContactMessage(
      formData.name,
      formData.email,
      formData.phone,
      formData.message
    );
    
    setLoading(false);

    if (res.success) {
      setStatus({ type: 'success', message: 'Message sent successfully! We will get in touch with you shortly.' });
      setFormData({ name: '', email: '', phone: '', message: '' });
    } else {
      setStatus({ type: 'error', message: res.error || 'Failed to send message. Please try again.' });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-md">
      {status && (
        <div
          className={`flex items-start gap-xs p-md rounded-lg border text-sm font-mono ${
            status.type === 'success'
              ? 'bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900/50 text-green-800 dark:text-green-300'
              : 'bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900/50 text-red-800 dark:text-red-300'
          }`}
        >
          {status.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
          )}
          <span>{status.message}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
        <div className="flex flex-col gap-xs">
          <label htmlFor="name" className="font-mono text-xs text-on-surface-variant uppercase font-bold">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            disabled={loading}
            className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
          />
        </div>
        <div className="flex flex-col gap-xs">
          <label htmlFor="email" className="font-mono text-xs text-on-surface-variant uppercase font-bold">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
            disabled={loading}
            className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
          />
        </div>
      </div>

      <div className="flex flex-col gap-xs">
        <label htmlFor="phone" className="font-mono text-xs text-on-surface-variant uppercase font-bold">
          Phone Number
        </label>
        <input
          id="phone"
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="+91-XXXXXXXXXX"
          disabled={loading}
          className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
        />
      </div>

      <div className="flex flex-col gap-xs">
        <label htmlFor="message" className="font-mono text-xs text-on-surface-variant uppercase font-bold">
          Your Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={formData.message}
          onChange={handleChange}
          placeholder="How can we help you?"
          disabled={loading}
          className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-primary text-white font-bold py-md rounded-lg hover:bg-primary/95 transition-all active:scale-95 disabled:opacity-75"
      >
        {loading ? 'Sending Message...' : 'Send Message'}
      </button>
    </form>
  );
}
