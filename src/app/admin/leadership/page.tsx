'use client';

import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { uploadImage } from '@/lib/storage';
import { Plus, Edit2, Trash2, X, Upload, Loader2 } from 'lucide-react';
import { Leader } from '@/lib/db';

export default function AdminLeadershipPage() {
  const [leaders, setLeaders] = useState<Leader[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form states
  const [editId, setEditId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [designation, setDesignation] = useState('');
  const [category, setCategory] = useState<'State' | 'District' | 'Local'>('State');
  const [biography, setBiography] = useState('');
  const [email, setEmail] = useState('');
  const [fbUrl, setFbUrl] = useState('');
  const [twitterUrl, setTwitterUrl] = useState('');
  const [instaUrl, setInstaUrl] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [sortOrder, setSortOrder] = useState(0);

  const fetchLeaders = async (showLoading = false) => {
    if (showLoading) {
      setLoading(true);
    }
    const { data, error: fetchError } = await supabase
      .from('leaders')
      .select('*')
      .order('sort_order', { ascending: true });
    if (!fetchError) {
      setLeaders(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    Promise.resolve().then(() => {
      fetchLeaders();
    });
  }, []);

  const openAddModal = () => {
    setEditId(null);
    setName('');
    setDesignation('');
    setCategory('State');
    setBiography('');
    setEmail('');
    setFbUrl('');
    setTwitterUrl('');
    setInstaUrl('');
    setImageUrl('');
    setSortOrder(0);
    setError(null);
    setIsModalOpen(true);
  };

  const openEditModal = (leader: Leader) => {
    setEditId(leader.id);
    setName(leader.name);
    setDesignation(leader.designation);
    setCategory(leader.category || 'State');
    setBiography(leader.biography || '');
    setEmail(leader.email || '');
    setFbUrl(leader.facebook_url || '');
    setTwitterUrl(leader.twitter_url || '');
    setInstaUrl(leader.instagram_url || '');
    setImageUrl(leader.profile_image_url || '');
    setSortOrder(leader.sort_order || 0);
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
      setError(res.error || 'Failed to upload profile photo.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this leader?')) return;
    const { error: deleteError } = await supabase.from('leaders').delete().eq('id', id);
    if (!deleteError) {
      fetchLeaders();
    } else {
      alert(deleteError.message);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitLoading(true);
    setError(null);

    const payload = {
      name,
      designation,
      category,
      biography: biography || null,
      email: email || null,
      facebook_url: fbUrl || null,
      twitter_url: twitterUrl || null,
      instagram_url: instaUrl || null,
      profile_image_url: imageUrl || null,
      sort_order: sortOrder,
      updated_at: new Date().toISOString(),
    };

    let resultError;

    if (editId) {
      const { error: updateError } = await supabase
        .from('leaders')
        .update(payload)
        .eq('id', editId);
      resultError = updateError;
    } else {
      const { error: insertError } = await supabase
        .from('leaders')
        .insert([payload]);
      resultError = insertError;
    }

    setSubmitLoading(false);

    if (resultError) {
      setError(resultError.message);
    } else {
      setIsModalOpen(false);
      fetchLeaders();
    }
  };

  return (
    <div className="space-y-xl">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-display text-headline-lg font-black text-on-surface">
            Leadership Directory
          </h1>
          <p className="text-on-surface-variant dark:text-gray-400 font-mono text-xs uppercase">
            Manage State, District, and Local Unit leaders
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="bg-primary text-white font-mono text-xs uppercase tracking-wider font-bold px-md py-xs rounded-lg hover:bg-primary/90 transition-all active:scale-95 flex items-center gap-xs"
        >
          <Plus className="w-4 h-4" /> Add Leader
        </button>
      </div>

      {/* Leaders List */}
      {loading ? (
        <div className="flex justify-center py-xl">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
        </div>
      ) : leaders.length === 0 ? (
        <div className="text-center py-xl bg-white dark:bg-surface-container-low rounded-xl border border-outline-variant/30">
          <p className="text-on-surface-variant">No leaders directories found. Add your first leader directory above.</p>
        </div>
      ) : (
        <div className="bg-white dark:bg-surface-container-low rounded-xl border border-outline-variant/30 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-outline-variant/30 text-on-surface-variant dark:text-gray-400 font-mono uppercase text-xs">
                  <th className="py-xs px-sm">Photo</th>
                  <th className="py-xs px-sm">Name</th>
                  <th className="py-xs px-sm">Designation</th>
                  <th className="py-xs px-sm">Category</th>
                  <th className="py-xs px-sm">Email</th>
                  <th className="py-xs px-sm">Sort Order</th>
                  <th className="py-xs px-sm text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/20">
                {leaders.map((leader) => (
                  <tr key={leader.id} className="hover:bg-surface-container-low dark:hover:bg-black/10 transition-colors">
                    <td className="py-md px-sm">
                      <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100 relative">
                        {leader.profile_image_url ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={leader.profile_image_url} alt={leader.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center font-display text-sm font-bold text-primary bg-primary/10">
                            {leader.name[0]}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="py-md px-sm font-bold text-on-surface">{leader.name}</td>
                    <td className="py-md px-sm font-mono text-xs text-on-surface-variant">{leader.designation}</td>
                    <td className="py-md px-sm font-mono text-xs">
                      <span className="bg-primary/10 text-primary px-sm py-base rounded-full font-bold uppercase tracking-wider text-[10px]">
                        {leader.category}
                      </span>
                    </td>
                    <td className="py-md px-sm text-on-surface-variant text-xs">{leader.email || '-'}</td>
                    <td className="py-md px-sm font-mono text-xs text-on-surface-variant">{leader.sort_order}</td>
                    <td className="py-md px-sm text-right space-x-xs">
                      <button
                        onClick={() => openEditModal(leader)}
                        className="text-primary hover:text-primary/80 p-xs transition-colors inline-block"
                        aria-label="Edit leader"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(leader.id)}
                        className="text-red-500 hover:text-red-700 p-xs transition-colors inline-block"
                        aria-label="Delete leader"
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
              {editId ? 'Edit Leader Details' : 'Add Leader'}
            </h2>

            {error && (
              <div className="p-md rounded-lg bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 text-red-800 dark:text-red-300 text-xs font-mono">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-sm text-left">
              <div className="grid grid-cols-2 gap-sm">
                {/* Name */}
                <div className="flex flex-col gap-xs">
                  <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Leader Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Comrade Sunil Kumar"
                    className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
                  />
                </div>

                {/* Designation */}
                <div className="flex flex-col gap-xs">
                  <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Designation</label>
                  <input
                    type="text"
                    required
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="State President"
                    className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-sm">
                {/* Category */}
                <div className="flex flex-col gap-xs">
                  <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as 'State' | 'District' | 'Local')}
                    className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
                  >
                    <option value="State">State Leadership</option>
                    <option value="District">District Leadership</option>
                    <option value="Local">Local Unit Leadership</option>
                  </select>
                </div>

                {/* Sort Order */}
                <div className="flex flex-col gap-xs">
                  <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Sort Order</label>
                  <input
                    type="number"
                    value={sortOrder}
                    onChange={(e) => setSortOrder(parseInt(e.target.value) || 0)}
                    className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
                  />
                </div>
              </div>

              {/* Biography */}
              <div className="flex flex-col gap-xs">
                <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Short Biography</label>
                <textarea
                  rows={3}
                  value={biography}
                  onChange={(e) => setBiography(e.target.value)}
                  placeholder="Comrade Sunil Kumar is an activist leading student rights initiatives since..."
                  className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface resize-none"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-xs">
                <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="comrade@dyfi.in"
                  className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
                />
              </div>

              {/* Social Links */}
              <div className="grid grid-cols-3 gap-sm">
                <div className="flex flex-col gap-xs">
                  <label className="font-mono text-[10px] text-on-surface-variant uppercase font-bold">Facebook URL</label>
                  <input
                    type="url"
                    value={fbUrl}
                    onChange={(e) => setFbUrl(e.target.value)}
                    placeholder="https://fb.com/..."
                    className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
                  />
                </div>
                <div className="flex flex-col gap-xs">
                  <label className="font-mono text-[10px] text-on-surface-variant uppercase font-bold">Twitter URL</label>
                  <input
                    type="url"
                    value={twitterUrl}
                    onChange={(e) => setTwitterUrl(e.target.value)}
                    placeholder="https://twitter.com/..."
                    className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
                  />
                </div>
                <div className="flex flex-col gap-xs">
                  <label className="font-mono text-[10px] text-on-surface-variant uppercase font-bold">Instagram URL</label>
                  <input
                    type="url"
                    value={instaUrl}
                    onChange={(e) => setInstaUrl(e.target.value)}
                    placeholder="https://instagr.am/..."
                    className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
                  />
                </div>
              </div>

              {/* Profile Image Upload */}
              <div className="flex flex-col gap-xs">
                <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Profile Photo</label>
                <div className="flex gap-md items-center">
                  <input
                    type="text"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://example.com/photo.jpg"
                    className="flex-1 bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
                  />
                  <label className="bg-surface-container hover:bg-surface-container-high border border-outline-variant/40 px-md py-xs rounded-lg cursor-pointer flex items-center gap-xs font-mono text-xs font-bold uppercase select-none">
                    <Upload className="w-4 h-4 text-primary" /> Upload
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitLoading}
                className="w-full bg-primary text-white font-mono text-xs uppercase tracking-widest font-bold py-md rounded-lg hover:bg-primary/95 transition-all active:scale-95 disabled:opacity-75 flex items-center justify-center gap-xs mt-md"
              >
                {submitLoading ? 'Saving...' : 'Save Leader'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
