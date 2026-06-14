'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/app/providers';
import { Sun, Moon, Menu, X } from 'lucide-react';

export default function Header({ orgName = 'DYFI' }: { orgName?: string }) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  // If path is under /admin, do not render public header
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Events Conducted', href: '/events' },
    { name: 'Upcoming Events', href: '/upcoming' },
    { name: 'Leadership Team', href: '/leadership' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant/30 shadow-sm dark:bg-black/60">
      <nav className="flex justify-between items-center w-full px-6 md:px-12 lg:px-16 max-w-none mx-auto h-16">
        <Link href="/" className="flex items-center gap-xs">
          <Image
            src="/logo.png"
            alt="DYFI Logo"
            width={40}
            height={40}
            className="object-contain"
            priority
          />
          <div className="font-display text-headline-md font-bold text-primary tracking-tight md:block hidden">
            {orgName}
          </div>
          <div className="font-display text-lg font-bold text-primary tracking-tight md:hidden">
            DYFI
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-md">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`font-mono text-label-sm uppercase transition-colors py-1 ${
                  isActive
                    ? 'text-primary font-bold border-b-2 border-primary'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-md">
          <button
            onClick={toggleTheme}
            className="p-xs rounded-lg hover:bg-surface-container-low transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5 text-secondary" />}
          </button>

          <Link href="/admin">
            <button className="bg-primary-container text-on-primary-container px-md py-xs rounded-lg font-mono text-label-sm uppercase hover:opacity-90 active:scale-95 transition-all hidden sm:inline-block">
              Admin
            </button>
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-xs text-on-surface hover:text-primary transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-surface dark:bg-black border-b border-outline-variant/30 px-gutter py-md space-y-sm">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block font-mono text-label-sm uppercase py-xs ${
                  isActive ? 'text-primary font-bold' : 'text-on-surface-variant'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <Link
            href="/admin"
            onClick={() => setIsOpen(false)}
            className="block font-mono text-label-sm uppercase py-xs text-primary font-bold"
          >
            Admin Dashboard
          </Link>
        </div>
      )}
    </header>
  );
}
