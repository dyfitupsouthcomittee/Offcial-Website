'use client';

import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import {
  CalendarDays,
  CalendarClock,
  Users2,
  Mail,
  MessageSquare,
  Loader2,
  Trash2
} from 'lucide-react';

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  created_at: string;
}

export default function AdminOverviewPage() {
  const [stats, setStats] = useState({
    totalEvents: 0,
    upcomingEvents: 0,
    totalLeaders: 0,
    subscribers: 0,
  });
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOverviewData = async () => {
      setLoading(true);
      try {
        const [
          { count: eventsCount },
          { count: upcomingCount },
          { count: leadersCount },
          { count: subsCount },
          { data: recentMsgs }
        ] = await Promise.all([
          supabase.from('events').select('*', { count: 'exact', head: true }),
          supabase.from('upcoming_events').select('*', { count: 'exact', head: true }),
          supabase.from('leaders').select('*', { count: 'exact', head: true }),
          supabase.from('newsletter_subscribers').select('*', { count: 'exact', head: true }),
          supabase.from('contact_messages').select('*').order('created_at', { ascending: false }).limit(5),
        ]);

        setStats({
          totalEvents: eventsCount || 0,
          upcomingEvents: upcomingCount || 0,
          totalLeaders: leadersCount || 0,
          subscribers: subsCount || 0,
        });

        setMessages(recentMsgs || []);
      } catch (err) {
        console.error('Error fetching dashboard stats:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchOverviewData();
  }, []);

  const handleDeleteMessage = async (id: string) => {
    if (!confirm('Are you sure you want to delete this message?')) return;
    const { error } = await supabase.from('contact_messages').delete().eq('id', id);
    if (!error) {
      setMessages(messages.filter((m) => m.id !== id));
    }
  };

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  const statCards = [
    { label: 'Conducted Events', value: stats.totalEvents, icon: CalendarDays, color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/20' },
    { label: 'Upcoming Events', value: stats.upcomingEvents, icon: CalendarClock, color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/20' },
    { label: 'Leaders Directory', value: stats.totalLeaders, icon: Users2, color: 'text-green-500 bg-green-50 dark:bg-green-950/20' },
    { label: 'Newsletter Subscribers', value: stats.subscribers, icon: Mail, color: 'text-purple-500 bg-purple-50 dark:bg-purple-950/20' },
  ];

  return (
    <div className="space-y-xl">
      {/* Title */}
      <div>
        <h1 className="font-display text-headline-lg font-black text-on-surface">
          Dashboard Overview
        </h1>
        <p className="text-on-surface-variant dark:text-gray-400 font-mono text-xs uppercase">
          Realtime metrics and notifications
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              className="bg-white dark:bg-surface-container-low p-md rounded-xl border border-outline-variant/30 flex items-center gap-md shadow-sm"
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 ${card.color}`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <span className="block font-mono text-xs uppercase text-on-surface-variant dark:text-gray-400">
                  {card.label}
                </span>
                <span className="font-display text-2xl font-black text-on-surface">
                  {card.value}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Messages & Feed */}
      <div className="grid grid-cols-1 gap-md">
        <div className="bg-white dark:bg-surface-container-low p-lg rounded-xl border border-outline-variant/30 shadow-sm space-y-md">
          <div className="flex items-center gap-xs border-b border-outline-variant/20 pb-sm">
            <MessageSquare className="w-5 h-5 text-primary" />
            <h2 className="font-display text-lg font-bold text-on-surface uppercase tracking-wider font-mono">
              Recent Contact Messages
            </h2>
          </div>

          {messages.length === 0 ? (
            <p className="text-sm text-on-surface-variant dark:text-gray-400">No contact messages received yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-outline-variant/30 text-on-surface-variant dark:text-gray-400 font-mono uppercase text-xs">
                    <th className="py-xs px-sm">Name</th>
                    <th className="py-xs px-sm">Email</th>
                    <th className="py-xs px-sm">Phone</th>
                    <th className="py-xs px-sm">Message</th>
                    <th className="py-xs px-sm">Date</th>
                    <th className="py-xs px-sm text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/20">
                  {messages.map((msg) => (
                    <tr key={msg.id} className="hover:bg-surface-container-low dark:hover:bg-black/20 transition-colors">
                      <td className="py-md px-sm font-bold text-on-surface truncate max-w-[120px]">{msg.name}</td>
                      <td className="py-md px-sm text-on-surface-variant truncate max-w-[150px]">{msg.email}</td>
                      <td className="py-md px-sm text-on-surface-variant font-mono text-xs">{msg.phone || '-'}</td>
                      <td className="py-md px-sm text-on-surface-variant text-xs max-w-[300px] whitespace-pre-line">{msg.message}</td>
                      <td className="py-md px-sm text-on-surface-variant font-mono text-xs whitespace-nowrap">
                        {new Date(msg.created_at).toLocaleDateString('en-IN', { dateStyle: 'short' })}
                      </td>
                      <td className="py-md px-sm text-right">
                        <button
                          onClick={() => handleDeleteMessage(msg.id)}
                          className="text-red-500 hover:text-red-700 p-xs transition-colors"
                          aria-label="Delete message"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
