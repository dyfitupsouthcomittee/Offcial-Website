'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Image from 'next/image';
import { supabase } from '@/lib/supabase';
import { User } from '@supabase/supabase-js';
import {
  LayoutDashboard,
  CalendarDays,
  CalendarClock,
  Users2,
  Image as ImageIcon,
  Settings,
  LogOut,
  Menu,
  X,
  Loader2,
  ArrowLeft
} from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // If we are on the login page, render children directly without auth wrapping/sidebar
  const isLoginPage = pathname === '/admin/login';

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session && !isLoginPage) {
        router.push('/admin/login');
      } else {
        setUser(session?.user || null);
        setLoading(false);
      }
    };

    checkUser();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!session && !isLoginPage) {
        router.push('/admin/login');
      } else {
        setUser(session?.user || null);
        setLoading(false);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [isLoginPage, router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/admin/login');
  };

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background dark:bg-black">
        <div className="flex flex-col items-center gap-xs">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
          <span className="font-mono text-xs text-on-surface-variant uppercase tracking-wider">
            Verifying Session...
          </span>
        </div>
      </div>
    );
  }

  const menuItems = [
    { name: 'Back to Website', href: '/', icon: ArrowLeft },
    { name: 'Overview', href: '/admin', icon: LayoutDashboard },
    { name: 'Conducted Events', href: '/admin/events', icon: CalendarDays },
    { name: 'Upcoming Events', href: '/admin/upcoming', icon: CalendarClock },
    { name: 'Leadership Team', href: '/admin/leadership', icon: Users2 },
    { name: 'Media Library', href: '/admin/media', icon: ImageIcon },
    { name: 'Website Settings', href: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background dark:bg-black">
      {/* Mobile Top Bar */}
      <div className="md:hidden h-16 border-b border-outline-variant/30 flex items-center justify-between px-gutter bg-surface dark:bg-surface-container-low w-full z-50">
        <Link href="/admin" className="flex items-center gap-xs">
          <Image src="/logo.png" alt="DYFI Logo" width={30} height={30} className="object-contain" />
          <span className="font-display font-bold text-primary text-sm">DYFI Admin</span>
        </Link>
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-xs text-on-surface hover:text-primary transition-colors"
        >
          {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside
        className={`fixed md:relative inset-y-0 left-0 w-64 bg-surface dark:bg-surface-container-low border-r border-outline-variant/30 flex flex-col justify-between p-md transform ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 transition-transform duration-300 z-40 h-full md:h-screen shrink-0 pt-20 md:pt-md`}
      >
        <div className="space-y-lg">
          {/* Logo */}
          <Link href="/" className="hidden md:flex items-center gap-xs mb-lg px-xs">
            <Image src="/logo.png" alt="DYFI Logo" width={35} height={35} className="object-contain" />
            <div className="font-display font-extrabold text-primary text-lg">
              DYFI Admin
            </div>
          </Link>

          {/* Menu */}
          <nav className="space-y-xs">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`flex items-center gap-xs px-md py-xs rounded-lg text-sm font-mono uppercase tracking-wide transition-all ${
                    isActive
                      ? 'bg-primary text-white font-bold'
                      : 'text-on-surface-variant hover:bg-surface-container-high hover:text-primary'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer & Logout */}
        <div className="space-y-sm pt-md border-t border-outline-variant/20">
          {user && (
            <div className="px-xs">
              <p className="text-xs font-mono text-on-surface-variant truncate">{user.email}</p>
              <p className="text-[10px] font-mono text-primary uppercase font-bold mt-base">Administrator</p>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-xs px-md py-xs text-sm font-mono uppercase tracking-wide text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-all"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-gutter md:p-xl overflow-y-auto h-screen">
        {children}
      </main>
    </div>
  );
}
