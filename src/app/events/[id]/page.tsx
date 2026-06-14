import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getEventById, getEvents } from '@/lib/db';
import { Calendar, MapPin, Tag, ArrowLeft } from 'lucide-react';

export const revalidate = 0;

interface EventDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EventDetailPage({ params }: EventDetailPageProps) {
  const { id } = await params;
  const { event, gallery } = await getEventById(id);

  if (!event) {
    notFound();
  }

  // Get related events (same category, limit 3, excluding current event)
  const allRelated = await getEvents({ category: event.category });
  const relatedEvents = allRelated.filter((evt) => evt.id !== event.id).slice(0, 3);

  return (
    <div className="max-w-container-max mx-auto px-gutter py-xl">
      <Link href="/events" className="inline-flex items-center gap-xs text-primary font-bold hover:underline mb-lg">
        <ArrowLeft className="w-4 h-4" /> Back to Events
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl">
        {/* Left column: Event main info */}
        <div className="lg:col-span-8 space-y-lg">
          <div className="space-y-sm">
            <span className="inline-block text-xs font-mono font-bold text-primary bg-primary/10 px-sm py-base rounded-full uppercase">
              {event.category}
            </span>
            <h1 className="font-display text-headline-lg font-black text-on-surface">
              {event.title}
            </h1>
            
            <div className="flex flex-wrap gap-md text-sm text-on-surface-variant font-mono">
              <div className="flex items-center gap-xs">
                <Calendar className="w-4 h-4 text-primary" />
                <span>{new Date(event.date).toLocaleDateString('en-IN', { dateStyle: 'full' })}</span>
              </div>
              <div className="flex items-center gap-xs">
                <MapPin className="w-4 h-4 text-primary" />
                <span>{event.venue}</span>
              </div>
            </div>
          </div>

          <div className="relative h-[400px] w-full rounded-xl overflow-hidden shadow-md bg-gray-100 dark:bg-gray-800">
            {event.featured_image_url ? (
              <Image
                src={event.featured_image_url}
                alt={event.title}
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-on-surface-variant opacity-50">
                No Featured Image
              </div>
            )}
          </div>

          <div className="prose dark:prose-invert max-w-none">
            <p className="text-on-surface-variant dark:text-gray-300 font-body text-body-lg leading-relaxed whitespace-pre-line">
              {event.description}
            </p>
          </div>

          {/* Event Gallery */}
          {gallery.length > 0 && (
            <div className="space-y-md pt-lg border-t border-outline-variant/30">
              <h2 className="font-display text-headline-md font-bold text-on-surface">
                Event Gallery
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-md">
                {gallery.map((imgUrl, index) => (
                  <div key={index} className="relative h-40 rounded-xl overflow-hidden group shadow-sm bg-gray-100 dark:bg-gray-800">
                    <Image
                      src={imgUrl}
                      alt={`${event.title} Gallery ${index + 1}`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right column: Related events */}
        <div className="lg:col-span-4 space-y-md">
          <div className="bg-surface-container-low dark:bg-surface-container-low p-lg rounded-xl border border-outline-variant/30">
            <h3 className="font-display text-lg font-bold text-on-surface mb-md pb-xs border-b border-outline-variant/20 uppercase tracking-wider font-mono">
              Related Events
            </h3>

            {relatedEvents.length === 0 ? (
              <p className="text-sm text-on-surface-variant dark:text-gray-400">No related events found.</p>
            ) : (
              <div className="space-y-md">
                {relatedEvents.map((evt) => (
                  <Link key={evt.id} href={`/events/${evt.id}`} className="group block space-y-xs">
                    <div className="relative h-32 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800">
                      {evt.featured_image_url ? (
                        <Image
                          src={evt.featured_image_url}
                          alt={evt.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-xs opacity-50">
                          No Image
                        </div>
                      )}
                    </div>
                    <span className="text-[10px] font-mono text-primary font-bold uppercase block mt-xs">
                      {evt.category}
                    </span>
                    <h4 className="font-bold text-sm text-on-surface group-hover:text-primary transition-colors line-clamp-1">
                      {evt.title}
                    </h4>
                    <p className="text-xs text-on-surface-variant dark:text-gray-400 line-clamp-2">
                      {evt.description}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
