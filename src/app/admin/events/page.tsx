'use client';

import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { uploadImage } from '@/lib/storage';
import { Plus, Edit2, Trash2, X, Upload, Loader2, Star } from 'lucide-react';
import { Event } from '@/lib/db';

export default function AdminEventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form states
  const [editId, setEditId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [venue, setVenue] = useState('');
  const [category, setCategory] = useState('Social Service');
  const [imageUrl, setImageUrl] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [status, setStatus] = useState<'Draft' | 'Published' | 'Archived'>('Published');

  const categories = [
    'Social Service',
    'Educational Programs',
    'Youth Programs',
    'Awareness Campaigns',
    'Environmental Activities',
    'Other',
  ];

  const fetchEvents = async (showLoading = false) => {
    if (showLoading) {
      setLoading(true);
    }
    const { data, error: fetchError } = await supabase
      .from('events')
      .select('*')
      .order('date', { ascending: false });
    if (!fetchError) {
      setEvents(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    Promise.resolve().then(() => {
      fetchEvents();
    });
  }, []);

  const openAddModal = () => {
    setEditId(null);
    setTitle('');
    setDescription('');
    setDate('');
    setVenue('');
    setCategory('Social Service');
    setImageUrl('');
    setIsFeatured(false);
    setStatus('Published');
    setError(null);
    setIsModalOpen(true);
  };

  const openEditModal = (evt: Event) => {
    setEditId(evt.id);
    setTitle(evt.title);
    setDescription(evt.description);
    setDate(evt.date);
    setVenue(evt.venue);
    setCategory(evt.category);
    setImageUrl(evt.featured_image_url || '');
    setIsFeatured(evt.is_featured || false);
    setStatus(evt.status || 'Published');
    setError(null);
    setIsModalOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSubmitLoading(true);
    setError(null);
    const res = await uploadImage(file);
    setSubmitLoading(false);

    if (res.url) {
      setImageUrl(res.url);
    } else {
      setError(res.error || 'Failed to upload image. Please verify your Supabase Storage bucket configurations.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this event?')) return;
    const { error: deleteError } = await supabase.from('events').delete().eq('id', id);
    if (!deleteError) {
      fetchEvents();
    } else {
      alert(deleteError.message);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitLoading(true);
    setError(null);

    const payload = {
      title,
      description,
      date,
      venue,
      category,
      featured_image_url: imageUrl || null,
      is_featured: isFeatured,
      status,
      updated_at: new Date().toISOString(),
    };

    let resultError;

    if (editId) {
      const { error: updateError } = await supabase
        .from('events')
        .update(payload)
        .eq('id', editId);
      resultError = updateError;
    } else {
      const { error: insertError } = await supabase
        .from('events')
        .insert([payload]);
      resultError = insertError;
    }

    setSubmitLoading(false);

    if (resultError) {
      setError(resultError.message);
    } else {
      setIsModalOpen(false);
      fetchEvents();
    }
  };

  return (
    <div className="space-y-xl">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-display text-headline-lg font-black text-on-surface">
            Conducted Events
          </h1>
          <p className="text-on-surface-variant dark:text-gray-400 font-mono text-xs uppercase">
            Manage completed activities and community operations
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="bg-primary text-white font-mono text-xs uppercase tracking-wider font-bold px-md py-xs rounded-lg hover:bg-primary/90 transition-all active:scale-95 flex items-center gap-xs"
        >
          <Plus className="w-4 h-4" /> Add Event
        </button>
      </div>

      {/* Events Table */}
      {loading ? (
        <div className="flex justify-center py-xl">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
        </div>
      ) : events.length === 0 ? (
        <div className="text-center py-xl bg-white dark:bg-surface-container-low rounded-xl border border-outline-variant/30">
          <p className="text-on-surface-variant">No events found. Add your first completed event above.</p>
        </div>
      ) : (
        <div className="bg-white dark:bg-surface-container-low rounded-xl border border-outline-variant/30 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-outline-variant/30 text-on-surface-variant dark:text-gray-400 font-mono uppercase text-xs">
                  <th className="py-xs px-sm">Featured Image</th>
                  <th className="py-xs px-sm">Title</th>
                  <th className="py-xs px-sm">Category</th>
                  <th className="py-xs px-sm">Date</th>
                  <th className="py-xs px-sm">Venue</th>
                  <th className="py-xs px-sm">Status</th>
                  <th className="py-xs px-sm text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/20">
                {events.map((evt) => (
                  <tr key={evt.id} className="hover:bg-surface-container-low dark:hover:bg-black/10 transition-colors">
                    <td className="py-md px-sm">
                      <div className="w-16 h-10 rounded overflow-hidden bg-gray-100 relative">
                        {evt.featured_image_url ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={evt.featured_image_url} alt={evt.title} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[8px] text-gray-400">No Img</div>
                        )}
                      </div>
                    </td>
                    <td className="py-md px-sm font-bold text-on-surface max-w-[200px] truncate">
                      <div className="flex items-center gap-xs">
                        {evt.is_featured && <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />}
                        <span className="truncate">{evt.title}</span>
                      </div>
                    </td>
                    <td className="py-md px-sm font-mono text-xs text-on-surface-variant">{evt.category}</td>
                    <td className="py-md px-sm font-mono text-xs text-on-surface-variant">
                      {new Date(evt.date).toLocaleDateString('en-IN', { dateStyle: 'short' })}
                    </td>
                    <td className="py-md px-sm text-on-surface-variant max-w-[150px] truncate">{evt.venue}</td>
                    <td className="py-md px-sm">
                      <span
                        className={`font-mono text-[10px] uppercase font-bold px-sm py-base rounded-full ${
                          evt.status === 'Published'
                            ? 'bg-green-50 text-green-700 dark:bg-green-950/20'
                            : evt.status === 'Draft'
                            ? 'bg-gray-100 text-gray-600 dark:bg-gray-800'
                            : 'bg-red-50 text-red-700 dark:bg-red-950/20'
                        }`}
                      >
                        {evt.status}
                      </span>
                    </td>
                    <td className="py-md px-sm text-right space-x-xs">
                      <button
                        onClick={() => openEditModal(evt)}
                        className="text-primary hover:text-primary/80 p-xs transition-colors inline-block"
                        aria-label="Edit event"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(evt.id)}
                        className="text-red-500 hover:text-red-700 p-xs transition-colors inline-block"
                        aria-label="Delete event"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-md z-50 overflow-y-auto">
          <div className="bg-white dark:bg-surface-container-low max-w-[512px] w-full p-lg rounded-2xl border border-outline-variant/30 shadow-2xl relative space-y-md my-lg">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-md right-md text-on-surface-variant hover:text-primary transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="font-display text-headline-md font-bold text-on-surface">
              {editId ? 'Edit Event' : 'Add Conducted Event'}
            </h2>

            {error && (
              <div className="p-md rounded-lg bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 text-red-800 dark:text-red-300 text-xs font-mono">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-sm text-left">
              {/* Title */}
              <div className="flex flex-col gap-xs">
                <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Event Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Mega Social Health Camp"
                  className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
                />
              </div>

              {/* Description */}
              <div className="flex flex-col gap-xs">
                <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Description</label>
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide a detailed write up of the event achievements..."
                  className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-sm">
                {/* Date */}
                <div className="flex flex-col gap-xs">
                  <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Date</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
                  />
                </div>

                {/* Category */}
                <div className="flex flex-col gap-xs">
                  <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Venue */}
              <div className="flex flex-col gap-xs">
                <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Venue</label>
                <input
                  type="text"
                  required
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                  placeholder="Town Hall, Trivandrum"
                  className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
                />
              </div>

              {/* Image Upload */}
              <div className="flex flex-col gap-xs">
                <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Featured Image</label>
                <div className="flex gap-md items-center">
                  <input
                    type="text"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://example.com/image.jpg"
                    className="flex-1 bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
                  />
                  <label className="bg-surface-container hover:bg-surface-container-high border border-outline-variant/40 px-md py-xs rounded-lg cursor-pointer flex items-center gap-xs font-mono text-xs font-bold uppercase select-none">
                    <Upload className="w-4 h-4 text-primary" /> Upload
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                </div>
              </div>

              {/* Status and Features */}
              <div className="grid grid-cols-2 gap-sm pt-sm items-center">
                <div className="flex flex-col gap-xs">
                  <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as 'Draft' | 'Published' | 'Archived')}
                    className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
                  >
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                    <option value="Archived">Archived</option>
                  </select>
                </div>

                <div className="flex items-center gap-xs mt-lg">
                  <input
                    type="checkbox"
                    id="isFeatured"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="w-4 h-4 rounded text-primary focus:ring-primary border-outline-variant/50"
                  />
                  <label htmlFor="isFeatured" className="font-mono text-xs text-on-surface font-bold uppercase select-none">
                    Featured Event
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitLoading}
                className="w-full bg-primary text-white font-mono text-xs uppercase tracking-widest font-bold py-md rounded-lg hover:bg-primary/95 transition-all active:scale-95 disabled:opacity-75 flex items-center justify-center gap-xs mt-md"
              >
                {submitLoading ? 'Saving...' : 'Save Event'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
