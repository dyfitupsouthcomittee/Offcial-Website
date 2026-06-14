'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { supabase } from '@/lib/supabase';
import { AlertCircle, Lock, Mail } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Check if already logged in
  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        router.push('/admin');
      }
    };
    checkSession();
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      setError(signInError.message);
      setLoading(false);
    } else {
      router.push('/admin');
      router.refresh();
    }
  };

  return (
    <div className="min-h-screen bg-background dark:bg-black flex items-center justify-center px-gutter py-xl">
      <div className="max-w-[448px] w-full bg-white dark:bg-surface-container-low p-lg rounded-2xl border border-outline-variant/30 shadow-lg space-y-lg text-center">
        <div className="flex flex-col items-center gap-xs">
          <Image
            src="/logo.png"
            alt="DYFI Logo"
            width={60}
            height={60}
            className="object-contain"
          />
          <h1 className="font-display text-headline-md font-extrabold text-on-surface">
            Admin Portal
          </h1>
          <p className="text-xs text-on-surface-variant dark:text-gray-400 font-mono uppercase tracking-wider">
            Democratic Youth Federation of India
          </p>
        </div>

        {error && (
          <div className="flex items-start gap-xs p-md rounded-lg border border-red-200 bg-red-50 dark:bg-red-950/20 dark:border-red-900/50 text-red-800 dark:text-red-300 text-xs font-mono text-left">
            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-md text-left">
          <div className="flex flex-col gap-xs">
            <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@dyfi.in"
                disabled={loading}
                className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg pl-9 pr-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
              />
              <Mail className="w-4 h-4 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div className="flex flex-col gap-xs">
            <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                disabled={loading}
                className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg pl-9 pr-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
              />
              <Lock className="w-4 h-4 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-white font-bold py-md rounded-lg hover:bg-primary/95 transition-all active:scale-95 disabled:opacity-75"
          >
            {loading ? 'Logging in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
