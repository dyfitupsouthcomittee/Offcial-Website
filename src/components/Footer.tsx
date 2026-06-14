'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Mail, MapPin, Phone } from 'lucide-react';

interface FooterProps {
  orgName?: string;
  address?: string;
  phone?: string;
  email?: string;
  fbUrl?: string;
  twitterUrl?: string;
  instaUrl?: string;
  ytUrl?: string;
}

export default function Footer({
  orgName = 'Democratic Youth Federation of India',
  address = 'DYFI National Committee, New Delhi, India',
  phone = '+91-11-23456789',
  email = 'contact@dyfi.in',
  fbUrl = '#',
  twitterUrl = '#',
  instaUrl = '#',
  ytUrl = '#',
}: FooterProps) {
  const pathname = usePathname();

  // If path is under /admin, do not render footer
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="bg-inverse-surface dark:bg-surface-container-lowest text-on-secondary-fixed-variant border-t border-outline-variant/10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-md w-full px-gutter py-xl max-w-container-max mx-auto">
        <div className="md:col-span-1 space-y-sm">
          <div className="flex items-center gap-xs">
            <Image
              src="/logo.png"
              alt="DYFI Logo"
              width={35}
              height={35}
              className="object-contain"
            />
            <div className="font-display text-headline-md font-bold text-on-primary-container">
              DYFI
            </div>
          </div>
          <p className="text-sm opacity-80 leading-relaxed text-on-surface-variant dark:text-gray-400">
            {orgName}. Organising Youth for Democracy, Equality, and Social Progress since 1980.
          </p>
        </div>

        <div>
          <h4 className="text-primary-fixed font-bold mb-md text-primary dark:text-red-400 uppercase font-mono text-xs tracking-wider">
            Quick Links
          </h4>
          <ul className="space-y-sm text-sm">
            <li>
              <Link href="/" className="hover:text-primary transition-all">
                Home
              </Link>
            </li>
            <li>
              <Link href="/events" className="hover:text-primary transition-all">
                Events Conducted
              </Link>
            </li>
            <li>
              <Link href="/upcoming" className="hover:text-primary transition-all">
                Upcoming Events
              </Link>
            </li>
            <li>
              <Link href="/leadership" className="hover:text-primary transition-all">
                Leadership Team
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-primary transition-all">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-primary-fixed font-bold mb-md text-primary dark:text-red-400 uppercase font-mono text-xs tracking-wider">
            Contact Details
          </h4>
          <ul className="space-y-sm text-sm text-on-surface-variant dark:text-gray-400">
            <li className="flex items-start gap-xs">
              <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <span>{address}</span>
            </li>
            <li className="flex items-center gap-xs">
              <Phone className="w-4 h-4 text-primary shrink-0" />
              <span>{phone}</span>
            </li>
            <li className="flex items-center gap-xs">
              <Mail className="w-4 h-4 text-primary shrink-0" />
              <span>{email}</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-primary-fixed font-bold mb-md text-primary dark:text-red-400 uppercase font-mono text-xs tracking-wider">
            Follow Us
          </h4>
          <div className="flex gap-sm">
            <a
              href={fbUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
              aria-label="Facebook"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
              </svg>
            </a>
            <a
              href={twitterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
              aria-label="Twitter"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a
              href={instaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
              aria-label="Instagram"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
            </a>
            <a
              href={ytUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
              aria-label="YouTube"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.507a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.871.507 9.388.507 9.388.507s7.517 0 9.388-.507a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 dark:border-gray-800 py-md px-gutter text-center text-xs opacity-60">
        © {new Date().getFullYear()} {orgName}. All Rights Reserved.
      </div>
    </footer>
  );
}
