import React from 'react';
import Image from 'next/image';
import { getUpcomingEvents } from '@/lib/db';
import CountdownTimer from '@/components/CountdownTimer';
import { Calendar, Clock, MapPin, ExternalLink } from 'lucide-react';

export const revalidate = 0;

export default async function UpcomingEventsPage() {
  const upcomingEvents = await getUpcomingEvents();

  // Find featured or closest event
  const featuredEvent = upcomingEvents.find((e) => e.is_featured) || upcomingEvents[0];
  const standardEvents = upcomingEvents.filter((e) => e.id !== featuredEvent?.id);

  return (
    <div className="max-w-container-max mx-auto px-gutter py-xl space-y-xl">
      {/* Page Header */}
      <div className="text-center">
        <span className="text-primary font-mono text-label-sm uppercase tracking-widest font-bold">
          GET INVOLVED
        </span>
        <h1 className="font-display text-headline-lg font-black mt-xs mb-sm">
          Upcoming Events
        </h1>
        <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
      </div>

      {upcomingEvents.length === 0 ? (
        <div className="text-center py-xl bg-surface-container-low rounded-xl border border-outline-variant/30">
          <p className="text-on-surface-variant">There are no upcoming events scheduled at the moment. Check back soon!</p>
        </div>
      ) : (
        <>
          {/* Featured Upcoming Event Section */}
          {featuredEvent && (
            <div className="bg-surface-container-low dark:bg-surface-container-low rounded-2xl overflow-hidden border border-outline-variant/30 grid grid-cols-1 lg:grid-cols-12 shadow-md">
              <div className="lg:col-span-7 relative min-h-[350px] bg-gray-100 dark:bg-gray-800">
                {featuredEvent.banner_url ? (
                  <Image
                    src={featuredEvent.banner_url}
                    alt={featuredEvent.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-on-surface-variant opacity-50">
                    No Banner Available
                  </div>
                )}
                <div className="absolute top-md left-md bg-primary text-white text-[10px] font-mono uppercase font-bold px-sm py-base rounded-full shadow-md">
                  Featured Event
                </div>
              </div>

              <div className="lg:col-span-5 p-lg flex flex-col justify-between space-y-md">
                <div className="space-y-sm">
                  <h2 className="font-display text-headline-md font-bold text-on-surface leading-tight">
                    {featuredEvent.title}
                  </h2>
                  <p className="text-on-surface-variant dark:text-gray-400 font-body text-body-md line-clamp-4">
                    {featuredEvent.description}
                  </p>
                </div>

                <div className="space-y-sm pt-sm border-t border-outline-variant/20">
                  <div className="grid grid-cols-2 gap-sm text-xs font-mono text-on-surface-variant">
                    <div className="flex items-center gap-xs">
                      <Calendar className="w-4 h-4 text-primary shrink-0" />
                      <span>{new Date(featuredEvent.date).toLocaleDateString('en-IN', { dateStyle: 'medium' })}</span>
                    </div>
                    <div className="flex items-center gap-xs">
                      <Clock className="w-4 h-4 text-primary shrink-0" />
                      <span>{featuredEvent.time.slice(0, 5)}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-xs text-xs font-mono text-on-surface-variant">
                    <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>{featuredEvent.venue}</span>
                  </div>
                </div>

                <div className="space-y-sm pt-sm border-t border-outline-variant/20">
                  <span className="block font-mono text-[10px] text-on-surface-variant uppercase font-bold tracking-wider mb-xs">
                    Time Left To Register:
                  </span>
                  <CountdownTimer targetDate={featuredEvent.date} targetTime={featuredEvent.time} />
                </div>

                {featuredEvent.registration_link && (
                  <a
                    href={featuredEvent.registration_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center bg-primary text-white font-bold py-md rounded-lg hover:bg-primary/95 transition-all active:scale-95 inline-flex items-center justify-center gap-xs"
                  >
                    Register Now <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          )}

          {/* Other Upcoming Events Grid */}
          {standardEvents.length > 0 && (
            <div className="space-y-md">
              <h3 className="font-display text-headline-md font-bold text-on-surface">
                More Events
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
                {standardEvents.map((evt) => (
                  <div
                    key={evt.id}
                    className="bg-white dark:bg-surface-container-low rounded-xl overflow-hidden border border-outline-variant/30 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                  >
                    <div className="h-44 relative bg-gray-100 dark:bg-gray-800">
                      {evt.banner_url ? (
                        <Image
                          src={evt.banner_url}
                          alt={evt.title}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-xs opacity-50">
                          No Banner
                        </div>
                      )}
                    </div>

                    <div className="p-md flex-grow flex flex-col justify-between space-y-md">
                      <div>
                        <h4 className="font-bold text-base text-on-surface line-clamp-1 mb-xs">
                          {evt.title}
                        </h4>
                        <p className="text-on-surface-variant dark:text-gray-400 text-xs line-clamp-3">
                          {evt.description}
                        </p>
                      </div>

                      <div className="space-y-xs pt-xs border-t border-outline-variant/20 text-xs font-mono text-on-surface-variant">
                        <div className="flex items-center gap-xs">
                          <Calendar className="w-3.5 h-3.5 text-primary shrink-0" />
                          <span>{new Date(evt.date).toLocaleDateString('en-IN', { dateStyle: 'medium' })}</span>
                        </div>
                        <div className="flex items-center gap-xs">
                          <Clock className="w-3.5 h-3.5 text-primary shrink-0" />
                          <span>{evt.time.slice(0, 5)}</span>
                        </div>
                        <div className="flex items-start gap-xs">
                          <MapPin className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                          <span className="truncate">{evt.venue}</span>
                        </div>
                      </div>

                      <div className="pt-xs border-t border-outline-variant/20">
                        <CountdownTimer targetDate={evt.date} targetTime={evt.time} />
                      </div>

                      {evt.registration_link && (
                        <a
                          href={evt.registration_link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full text-center bg-primary text-white font-bold py-xs text-xs rounded-lg hover:bg-primary/95 transition-all active:scale-95 inline-flex items-center justify-center gap-xs mt-xs"
                        >
                          Register Now <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
