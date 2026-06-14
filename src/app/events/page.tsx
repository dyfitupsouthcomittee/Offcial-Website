import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getEvents } from '@/lib/db';
import { Calendar, MapPin, Search } from 'lucide-react';

export const revalidate = 0;

interface EventsPageProps {
  searchParams: Promise<{
    search?: string;
    category?: string;
    date?: string;
  }>;
}

export default async function EventsPage({ searchParams }: EventsPageProps) {
  const { search = '', category = 'All', date = '' } = await searchParams;

  const categories = [
    'All',
    'Social Service',
    'Educational Programs',
    'Youth Programs',
    'Awareness Campaigns',
    'Environmental Activities',
    'Other',
  ];

  const rawEvents = await getEvents({
    search: search || undefined,
    category: category !== 'All' ? category : undefined,
  });

  // Client-side date filter translation to DB logic
  let filteredEvents = rawEvents;
  if (date) {
    filteredEvents = rawEvents.filter((evt) => evt.date === date);
  }

  return (
    <div className="max-w-container-max mx-auto px-gutter py-xl">
      {/* Page Header */}
      <div className="text-center mb-xl">
        <span className="text-primary font-mono text-label-sm uppercase tracking-widest font-bold">
          OUR HISTORY
        </span>
        <h1 className="font-display text-headline-lg font-black mt-xs mb-sm">
          Events Conducted
        </h1>
        <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
      </div>

      {/* Filter / Search Bar */}
      <div className="bg-surface-container-low dark:bg-surface-container-low p-md rounded-xl border border-outline-variant/30 mb-lg">
        <form method="GET" className="grid grid-cols-1 md:grid-cols-4 gap-md items-end">
          {/* Search */}
          <div className="flex flex-col gap-xs">
            <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Search</label>
            <div className="relative">
              <input
                type="text"
                name="search"
                defaultValue={search}
                placeholder="Search events..."
                className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg pl-9 pr-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
              />
              <Search className="w-4 h-4 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Category */}
          <div className="flex flex-col gap-xs">
            <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Category</label>
            <select
              name="category"
              defaultValue={category}
              className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Date */}
          <div className="flex flex-col gap-xs">
            <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Date</label>
            <input
              type="date"
              name="date"
              defaultValue={date}
              className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-primary text-white text-sm font-bold py-xs rounded-lg hover:bg-primary/95 transition-all active:scale-95"
          >
            Apply Filters
          </button>
        </form>
      </div>

      {/* Grid List */}
      {filteredEvents.length === 0 ? (
        <div className="text-center py-xl bg-surface-container-low rounded-xl border border-outline-variant/30">
          <p className="text-on-surface-variant">No conducted events found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-md">
          {filteredEvents.map((evt) => (
            <Link key={evt.id} href={`/events/${evt.id}`}>
              <div className="bg-white dark:bg-surface-container-low rounded-xl overflow-hidden border border-outline-variant/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group h-full flex flex-col justify-between">
                <div className="h-48 relative overflow-hidden bg-gray-100 dark:bg-gray-800">
                  {evt.featured_image_url ? (
                    <Image
                      src={evt.featured_image_url}
                      alt={evt.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-on-surface-variant opacity-50">
                      No Image Available
                    </div>
                  )}
                </div>
                <div className="p-md flex-grow flex flex-col justify-between">
                  <div>
                    <span className="inline-block text-[10px] font-mono font-bold text-primary bg-primary/10 px-sm py-base rounded-full uppercase mb-xs">
                      {evt.category}
                    </span>
                    <h3 className="font-display text-lg font-bold mb-sm text-on-surface group-hover:text-primary transition-colors line-clamp-2">
                      {evt.title}
                    </h3>
                    <p className="text-on-surface-variant dark:text-gray-400 text-sm line-clamp-3">
                      {evt.description}
                    </p>
                  </div>
                  <div className="mt-md pt-sm border-t border-outline-variant/20 space-y-xs">
                    <div className="flex items-center gap-xs text-xs font-mono text-on-surface-variant">
                      <Calendar className="w-4 h-4 text-primary shrink-0" />
                      <span>{new Date(evt.date).toLocaleDateString('en-IN', { dateStyle: 'long' })}</span>
                    </div>
                    <div className="flex items-center gap-xs text-xs font-mono text-on-surface-variant">
                      <MapPin className="w-4 h-4 text-primary shrink-0" />
                      <span className="truncate">{evt.venue}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
