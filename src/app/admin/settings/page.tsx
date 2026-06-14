'use client';

import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { uploadImage } from '@/lib/storage';
import { Save, Loader2, Upload, AlertCircle, CheckCircle } from 'lucide-react';

export default function AdminSettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saveLoading, setSaveLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Form states
  const [orgName, setOrgName] = useState('');
  const [tagline, setTagline] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [officeAddress, setOfficeAddress] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [googleMapsEmbed, setGoogleMapsEmbed] = useState('');
  const [fbUrl, setFbUrl] = useState('');
  const [twitterUrl, setTwitterUrl] = useState('');
  const [instaUrl, setInstaUrl] = useState('');
  const [ytUrl, setYtUrl] = useState('');
  
  // Bento about info
  const [aboutHistory, setAboutHistory] = useState('');
  const [aboutMission, setAboutMission] = useState('');
  const [aboutVision, setAboutVision] = useState('');
  const [aboutObjectives, setAboutObjectives] = useState('');

  useEffect(() => {
    const fetchSettings = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('website_settings')
        .select('*')
        .eq('id', 1)
        .single();

      if (!error && data) {
        setOrgName(data.org_name || '');
        setTagline(data.tagline || '');
        setLogoUrl(data.logo_url || '');
        setOfficeAddress(data.office_address || '');
        setEmailAddress(data.email_address || '');
        setPhoneNumber(data.phone_number || '');
        setGoogleMapsEmbed(data.google_maps_embed || '');
        setFbUrl(data.facebook_url || '');
        setTwitterUrl(data.twitter_url || '');
        setInstaUrl(data.instagram_url || '');
        setYtUrl(data.youtube_url || '');
        setAboutHistory(data.about_history || '');
        setAboutMission(data.about_mission || '');
        setAboutVision(data.about_vision || '');
        setAboutObjectives(data.about_objectives || '');
      }
      setLoading(false);
    };

    fetchSettings();
  }, []);

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSaveLoading(true);
    setStatus(null);
    const res = await uploadImage(file);
    setSaveLoading(false);

    if (res.url) {
      setLogoUrl(res.url);
      setStatus({ type: 'success', message: 'Logo uploaded successfully. Save changes to make it permanent.' });
    } else {
      setStatus({ type: 'error', message: res.error || 'Failed to upload logo.' });
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveLoading(true);
    setStatus(null);

    const payload = {
      org_name: orgName,
      tagline,
      logo_url: logoUrl || null,
      office_address: officeAddress,
      email_address: emailAddress,
      phone_number: phoneNumber,
      google_maps_embed: googleMapsEmbed || null,
      facebook_url: fbUrl,
      twitter_url: twitterUrl,
      instagram_url: instaUrl,
      youtube_url: ytUrl,
      about_history: aboutHistory,
      about_mission: aboutMission,
      about_vision: aboutVision,
      about_objectives: aboutObjectives,
      updated_at: new Date().toISOString(),
    };

    const { error } = await supabase
      .from('website_settings')
      .update(payload)
      .eq('id', 1);

    setSaveLoading(false);

    if (error) {
      setStatus({ type: 'error', message: error.message });
    } else {
      setStatus({ type: 'success', message: 'Settings saved successfully! Fresh configs loaded.' });
    }
  };

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-xl max-w-4xl">
      {/* Title */}
      <div>
        <h1 className="font-display text-headline-lg font-black text-on-surface">
          Website Settings
        </h1>
        <p className="text-on-surface-variant dark:text-gray-400 font-mono text-xs uppercase">
          Modify brand assets, office profiles, social coordinates, and content structure
        </p>
      </div>

      {status && (
        <div
          className={`flex items-start gap-xs p-md rounded-lg border text-sm font-mono ${
            status.type === 'success'
              ? 'bg-green-50 border-green-200 dark:bg-green-950/20 dark:border-green-900/50 text-green-800 dark:text-green-300'
              : 'bg-red-50 border-red-200 dark:bg-red-950/20 dark:border-red-900/50 text-red-800 dark:text-red-300'
          }`}
        >
          {status.type === 'success' ? (
            <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
          )}
          <span>{status.message}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-lg">
        {/* Core Settings */}
        <div className="bg-white dark:bg-surface-container-low p-lg rounded-xl border border-outline-variant/30 shadow-sm space-y-md">
          <h2 className="font-display text-lg font-bold text-on-surface border-b border-outline-variant/20 pb-xs uppercase tracking-wider font-mono">
            Core Information
          </h2>

          <div className="flex flex-col gap-xs">
            <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Organization Name</label>
            <input
              type="text"
              required
              value={orgName}
              onChange={(e) => setOrgName(e.target.value)}
              className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
            />
          </div>

          <div className="flex flex-col gap-xs">
            <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Tagline</label>
            <textarea
              required
              rows={2}
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface resize-none"
            />
          </div>

          {/* Logo URL */}
          <div className="flex flex-col gap-xs">
            <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Logo</label>
            <div className="flex gap-md items-center">
              <input
                type="text"
                value={logoUrl}
                onChange={(e) => setLogoUrl(e.target.value)}
                placeholder="/logo.png"
                className="flex-1 bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
              />
              <label className="bg-surface-container hover:bg-surface-container-high border border-outline-variant/40 px-md py-xs rounded-lg cursor-pointer flex items-center gap-xs font-mono text-xs font-bold uppercase select-none">
                <Upload className="w-4 h-4 text-primary" /> Upload logo
                <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
              </label>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-white dark:bg-surface-container-low p-lg rounded-xl border border-outline-variant/30 shadow-sm space-y-md">
          <h2 className="font-display text-lg font-bold text-on-surface border-b border-outline-variant/20 pb-xs uppercase tracking-wider font-mono">
            Contact & Address Profiles
          </h2>

          <div className="flex flex-col gap-xs">
            <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Office Address</label>
            <textarea
              required
              rows={2}
              value={officeAddress}
              onChange={(e) => setOfficeAddress(e.target.value)}
              className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface resize-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-sm">
            <div className="flex flex-col gap-xs">
              <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Email Address</label>
              <input
                type="email"
                required
                value={emailAddress}
                onChange={(e) => setEmailAddress(e.target.value)}
                className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
              />
            </div>
            <div className="flex flex-col gap-xs">
              <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Phone Number</label>
              <input
                type="text"
                required
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
              />
            </div>
          </div>

          <div className="flex flex-col gap-xs">
            <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Google Maps Embed link (src url inside iframe)</label>
            <input
              type="text"
              value={googleMapsEmbed}
              onChange={(e) => setGoogleMapsEmbed(e.target.value)}
              placeholder="https://google.com/maps/embed/..."
              className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
            />
          </div>
        </div>

        {/* About Bento Text Content */}
        <div className="bg-white dark:bg-surface-container-low p-lg rounded-xl border border-outline-variant/30 shadow-sm space-y-md">
          <h2 className="font-display text-lg font-bold text-on-surface border-b border-outline-variant/20 pb-xs uppercase tracking-wider font-mono">
            Bento About Section Content
          </h2>

          <div className="flex flex-col gap-xs">
            <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Our History</label>
            <textarea
              rows={3}
              value={aboutHistory}
              onChange={(e) => setAboutHistory(e.target.value)}
              className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface resize-none"
            />
          </div>

          <div className="flex flex-col gap-xs">
            <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Vision</label>
            <textarea
              rows={3}
              value={aboutVision}
              onChange={(e) => setAboutVision(e.target.value)}
              className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface resize-none"
            />
          </div>

          <div className="flex flex-col gap-xs">
            <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Mission</label>
            <textarea
              rows={3}
              value={aboutMission}
              onChange={(e) => setAboutMission(e.target.value)}
              className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface resize-none"
            />
          </div>

          <div className="flex flex-col gap-xs">
            <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Objectives</label>
            <textarea
              rows={3}
              value={aboutObjectives}
              onChange={(e) => setAboutObjectives(e.target.value)}
              className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface resize-none"
            />
          </div>
        </div>

        {/* Social coordinates */}
        <div className="bg-white dark:bg-surface-container-low p-lg rounded-xl border border-outline-variant/30 shadow-sm space-y-md">
          <h2 className="font-display text-lg font-bold text-on-surface border-b border-outline-variant/20 pb-xs uppercase tracking-wider font-mono">
            Social Media Coordinates
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-sm">
            <div className="flex flex-col gap-xs">
              <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Facebook URL</label>
              <input
                type="text"
                value={fbUrl}
                onChange={(e) => setFbUrl(e.target.value)}
                className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
              />
            </div>
            <div className="flex flex-col gap-xs">
              <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Twitter URL</label>
              <input
                type="text"
                value={twitterUrl}
                onChange={(e) => setTwitterUrl(e.target.value)}
                className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
              />
            </div>
            <div className="flex flex-col gap-xs">
              <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Instagram URL</label>
              <input
                type="text"
                value={instaUrl}
                onChange={(e) => setInstaUrl(e.target.value)}
                className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
              />
            </div>
            <div className="flex flex-col gap-xs">
              <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">YouTube URL</label>
              <input
                type="text"
                value={ytUrl}
                onChange={(e) => setYtUrl(e.target.value)}
                className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={saveLoading}
          className="bg-primary text-white font-mono text-xs uppercase tracking-widest font-bold px-lg py-md rounded-lg hover:bg-primary/90 transition-all active:scale-95 flex items-center gap-xs shadow-md disabled:opacity-75"
        >
          {saveLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" /> Saving...
            </>
          ) : (
            <>
              <Save className="w-5 h-5" /> Save All Settings
            </>
          )}
        </button>
      </form>
    </div>
  );
}
