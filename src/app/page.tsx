import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getWebsiteSettings, getEvents, getLeaders } from '@/lib/db';
import StatsSection from '@/components/StatsSection';
import NewsletterForm from '@/components/NewsletterForm';
import {
  Users,
  HeartHandshake,
  GraduationCap,
  Leaf,
  Megaphone,
  Network,
  History,
  Target,
  Eye,
  ArrowRight,
  MapPin,
  Calendar
} from 'lucide-react';

export const revalidate = 0; // Fetch fresh data always

export default async function HomePage() {
  const settings = await getWebsiteSettings();
  const recentEvents = await getEvents({ limit: 4 });
  const allLeaders = await getLeaders();
  const featuredLeaders = allLeaders.slice(0, 4); // Show first 4 leaders in preview

  const activities = [
    {
      title: 'Youth Development',
      description: 'Skill training workshops, leadership seminars, and talent promotion platforms across India.',
      icon: Users,
    },
    {
      title: 'Social Service',
      description: 'Disaster relief operations, blood donation camps, and supporting marginalized communities.',
      icon: HeartHandshake,
    },
    {
      title: 'Educational Programs',
      description: 'Coaching centers for students, literacy campaigns, and advocating for public education rights.',
      icon: GraduationCap,
    },
    {
      title: 'Environmental Campaigns',
      description: 'Tree plantation drives, waste management awareness, and climate justice initiatives.',
      icon: Leaf,
    },
    {
      title: 'Awareness Programs',
      description: 'Free health check-up camps, medicine distribution, and public health advocacy.',
      icon: Megaphone,
    },
    {
      title: 'Community Outreach',
      description: 'Grassroots level interaction to solve local grievances and foster communal harmony.',
      icon: Network,
    },
  ];

  return (
    <div className="space-y-0 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/35 z-10"></div>
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCec8_F2nyHVI_YX_OhiaX9II-XsNlU019W-fiYrF83DdGS3xQmwInO1x5kgOvFRUmD0d3s4pW5TBmgG66yHxJQkQWE_117CHO5SA4_6h1hb5rxzh3MJYZtmFmHHm3ChP6vvSWr-oBzWytkEr1BswjxMgZJAbwqV2vALtNsF5Y8yVJDBKhFNKbSndappucFvDeTQPaoXLOCvQcu5UIeQr3druzwI1j1VwgBZc89ol9aor8AupEr5RtijxvAWrWNTyzjLtziaO2sk20"
            alt="DYFI Youth Unity"
            fill
            priority
            className="object-cover"
          />
        </div>
        
        <div className="relative z-20 px-gutter max-w-container-max mx-auto w-full py-xl text-on-primary">
          <div className="md:max-w-3xl space-y-md">
            <div className="flex items-center gap-sm">
              <Image
                src="/logo.png"
                alt="DYFI Logo"
                width={80}
                height={80}
                className="object-contain filter drop-shadow-lg"
              />
              <span className="font-mono text-label-sm tracking-widest text-primary bg-white px-sm py-base rounded-full uppercase font-bold">
                Vanguard of Youth
              </span>
            </div>
            
            <h1 className="font-display text-headline-lg-mobile md:text-display-lg font-black leading-tight drop-shadow-md">
              {settings.org_name}
            </h1>
            
            <p className="font-body text-body-lg max-w-2xl opacity-90 drop-shadow">
              {settings.tagline}
            </p>
            
            <div className="flex flex-wrap gap-md pt-sm">
              <Link href="/contact">
                <button className="bg-primary text-white px-lg py-md rounded-lg font-bold hover:bg-primary/90 transition-all active:scale-95 shadow-md">
                  Join Us
                </button>
              </Link>
              <Link href="/events">
                <button className="border-2 border-on-primary text-on-primary px-lg py-md rounded-lg font-bold hover:bg-on-primary/10 transition-all active:scale-95 glass-panel">
                  View Events
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section (Bento Style) */}
      <section className="py-xl px-gutter max-w-container-max mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-md">
          {/* Who We Are */}
          <div className="md:col-span-8 bg-surface-container-low dark:bg-surface-container-low p-lg rounded-xl border border-outline-variant/30 flex flex-col justify-center">
            <span className="text-primary font-mono text-label-sm mb-base uppercase tracking-widest font-bold">
              ABOUT US
            </span>
            <h2 className="font-display text-headline-md font-bold mb-md text-on-surface">
              Who We Are
            </h2>
            <p className="text-on-surface-variant font-body text-body-md leading-relaxed">
              The Democratic Youth Federation of India (DYFI) is a premier democratic youth organization in India. Formed in 1980, we represent the aspirations of millions of young Indians who seek a society free from exploitation, communalism, and inequality. We believe in the power of youth to transform the nation through organized, principled action.
            </p>
          </div>

          {/* History */}
          <div className="md:col-span-4 bg-primary text-on-primary p-lg rounded-xl flex flex-col justify-between shadow-lg">
            <History className="w-12 h-12 mb-md text-white" />
            <div>
              <h2 className="font-display text-headline-md font-bold mb-xs">
                Our History
              </h2>
              <p className="font-body text-body-md opacity-90">
                {settings.about_history}
              </p>
            </div>
          </div>

          {/* Vision */}
          <div className="md:col-span-4 bg-surface-container-high dark:bg-surface-container-high p-lg rounded-xl border border-outline-variant/30">
            <div className="flex items-center gap-xs mb-sm">
              <Eye className="w-6 h-6 text-primary" />
              <h3 className="font-display text-lg font-bold text-primary uppercase tracking-wide">
                Vision
              </h3>
            </div>
            <p className="text-on-surface-variant font-body text-body-sm leading-relaxed">
              {settings.about_vision}
            </p>
          </div>

          {/* Mission */}
          <div className="md:col-span-4 bg-surface-container-high dark:bg-surface-container-high p-lg rounded-xl border border-outline-variant/30">
            <div className="flex items-center gap-xs mb-sm">
              <Target className="w-6 h-6 text-primary" />
              <h3 className="font-display text-lg font-bold text-primary uppercase tracking-wide">
                Mission
              </h3>
            </div>
            <p className="text-on-surface-variant font-body text-body-sm leading-relaxed">
              {settings.about_mission}
            </p>
          </div>

          {/* Objectives */}
          <div className="md:col-span-4 bg-surface-container-high dark:bg-surface-container-high p-lg rounded-xl border border-outline-variant/30">
            <div className="flex items-center gap-xs mb-sm">
              <Users className="w-6 h-6 text-primary" />
              <h3 className="font-display text-lg font-bold text-primary uppercase tracking-wide">
                Objectives
              </h3>
            </div>
            <p className="text-on-surface-variant font-body text-body-sm leading-relaxed">
              {settings.about_objectives}
            </p>
          </div>
        </div>
      </section>

      {/* Achievements (Animated Counters) */}
      <StatsSection />

      {/* Key Activities */}
      <section className="py-xl px-gutter max-w-container-max mx-auto">
        <div className="text-center mb-xl">
          <span className="text-primary font-mono text-label-sm uppercase tracking-widest font-bold">
            WHAT WE DO
          </span>
          <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface font-extrabold mb-sm mt-xs">
            Key Activities
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
          {activities.map((act, idx) => {
            const Icon = act.icon;
            return (
              <div
                key={idx}
                className="group bg-white dark:bg-surface-container-low p-lg rounded-xl border border-outline-variant/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-md group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <Icon className="w-6 h-6 text-primary group-hover:text-white" />
                </div>
                <h3 className="font-display text-headline-md font-bold mb-sm text-on-surface">
                  {act.title}
                </h3>
                <p className="text-on-surface-variant dark:text-gray-400 font-body text-body-md">
                  {act.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent Activities / Events Section */}
      <section className="py-xl bg-surface-container-low dark:bg-surface-container-low/50">
        <div className="px-gutter max-w-container-max mx-auto">
          <div className="flex justify-between items-end mb-xl">
            <div>
              <span className="text-primary font-mono text-label-sm uppercase tracking-widest font-bold">
                OUR IMPACT
              </span>
              <h2 className="font-display text-headline-lg text-on-surface font-extrabold mt-xs">
                Recent Events & Activities
              </h2>
              <p className="text-on-surface-variant dark:text-gray-400">
                Updates from our units across the country
              </p>
            </div>
            <Link href="/events" className="text-primary font-bold hover:underline flex items-center gap-xs">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {recentEvents.length === 0 ? (
            <div className="text-center py-xl bg-white dark:bg-surface-container-low rounded-xl border border-outline-variant/20">
              <p className="text-on-surface-variant">No conducted events found in the database. Add them in the Admin panel.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-md">
              {recentEvents.map((evt) => (
                <div
                  key={evt.id}
                  className="bg-white dark:bg-surface-container-low rounded-xl overflow-hidden border border-outline-variant/30 hover:shadow-xl transition-all duration-300 group flex flex-col"
                >
                  <div className="h-48 overflow-hidden relative bg-gray-100 dark:bg-gray-800">
                    {evt.featured_image_url ? (
                      <Image
                        src={evt.featured_image_url}
                        alt={evt.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-on-surface-variant opacity-50">
                        No Image
                      </div>
                    )}
                  </div>
                  <div className="p-md flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-xs text-primary font-mono text-label-sm font-bold uppercase mb-xs">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{new Date(evt.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                      </div>
                      <h4 className="font-bold text-base mb-xs text-on-surface group-hover:text-primary transition-colors line-clamp-2">
                        {evt.title}
                      </h4>
                      <p className="text-on-surface-variant dark:text-gray-400 text-sm line-clamp-2">
                        {evt.description}
                      </p>
                    </div>
                    <div className="mt-md pt-sm border-t border-outline-variant/20 flex items-center gap-xs text-xs font-mono text-on-surface-variant">
                      <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span className="truncate">{evt.venue}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Leadership Preview */}
      <section className="py-xl px-gutter max-w-container-max mx-auto">
        <div className="text-center mb-xl">
          <span className="text-primary font-mono text-label-sm uppercase tracking-widest font-bold">
            LEADERSHIP
          </span>
          <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface font-extrabold mt-xs mb-sm">
            Featured Leadership
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        {featuredLeaders.length === 0 ? (
          <div className="text-center py-xl bg-surface-container-low rounded-xl border border-outline-variant/20">
            <p className="text-on-surface-variant">No leaders in database. Manage them in Admin Panel.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-md">
            {featuredLeaders.map((leader) => (
              <div
                key={leader.id}
                className="bg-white dark:bg-surface-container-low rounded-xl overflow-hidden border border-outline-variant/30 hover:shadow-lg transition-all duration-300 flex flex-col items-center p-md text-center group"
              >
                <div className="w-32 h-32 rounded-full overflow-hidden relative mb-md border-2 border-primary/20 group-hover:border-primary transition-colors">
                  {leader.profile_image_url ? (
                    <Image
                      src={leader.profile_image_url}
                      alt={leader.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-primary/10 flex items-center justify-center font-display text-2xl font-bold text-primary">
                      {leader.name[0]}
                    </div>
                  )}
                </div>
                <h4 className="font-display text-lg font-bold text-on-surface">
                  {leader.name}
                </h4>
                <span className="font-mono text-[10px] text-primary uppercase font-bold bg-primary/10 px-sm py-base rounded-full mt-xs">
                  {leader.designation}
                </span>
                <p className="text-on-surface-variant dark:text-gray-400 text-xs mt-sm line-clamp-3">
                  {leader.biography}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Newsletter / CTA */}
      <NewsletterForm />
    </div>
  );
}
