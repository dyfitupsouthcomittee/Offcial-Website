'use client';

import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { uploadImage } from '@/lib/storage';
import {
  Save,
  Loader2,
  Upload,
  AlertCircle,
  CheckCircle,
  Lock,
  User,
  Users,
  Plus,
  Trash2,
  Settings
} from 'lucide-react';

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState<'website' | 'account' | 'admins'>('website');
  const [loading, setLoading] = useState(true);
  const [saveLoading, setSaveLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // ------------------ Tab 1: Website Settings States ------------------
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

  // ------------------ Tab 2: Account Settings States ------------------
  const [currentUserEmail, setCurrentUserEmail] = useState<string | null>(null);
  const [newEmail, setNewEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [credLoading, setCredLoading] = useState(false);

  // ------------------ Tab 3: Admin Management States ------------------
  const [adminUsers, setAdminUsers] = useState<{ id: string | null; email: string }[]>([]);
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [adminLoading, setAdminLoading] = useState(false);

  const fetchAdmins = async () => {
    const { data, error } = await supabase
      .from('admin_users')
      .select('*')
      .order('email', { ascending: true });
    if (!error && data) {
      setAdminUsers(data);
    }
  };

  useEffect(() => {
    const fetchInitialData = async () => {
      setLoading(true);
      
      // Get current auth session
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        setCurrentUserEmail(session.user.email || null);
        setNewEmail(session.user.email || '');
      }

      // Load website settings
      const { data: settingsData, error: settingsError } = await supabase
        .from('website_settings')
        .select('*')
        .eq('id', 1)
        .single();

      if (!settingsError && settingsData) {
        setOrgName(settingsData.org_name || '');
        setTagline(settingsData.tagline || '');
        setLogoUrl(settingsData.logo_url || '');
        setOfficeAddress(settingsData.office_address || '');
        setEmailAddress(settingsData.email_address || '');
        setPhoneNumber(settingsData.phone_number || '');
        setGoogleMapsEmbed(settingsData.google_maps_embed || '');
        setFbUrl(settingsData.facebook_url || '');
        setTwitterUrl(settingsData.twitter_url || '');
        setInstaUrl(settingsData.instagram_url || '');
        setYtUrl(settingsData.youtube_url || '');
        setAboutHistory(settingsData.about_history || '');
        setAboutMission(settingsData.about_mission || '');
        setAboutVision(settingsData.about_vision || '');
        setAboutObjectives(settingsData.about_objectives || '');
      }

      // Load administrators list
      await fetchAdmins();

      setLoading(false);
    };

    fetchInitialData();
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

  const handleSaveWebsiteSettings = async (e: React.FormEvent) => {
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

  const handleUpdateCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword && newPassword !== confirmPassword) {
      setStatus({ type: 'error', message: 'Passwords do not match.' });
      return;
    }

    setCredLoading(true);
    setStatus(null);

    const updates: { email?: string; password?: string } = {};
    if (newEmail && newEmail !== currentUserEmail) {
      updates.email = newEmail;
    }
    if (newPassword) {
      updates.password = newPassword;
    }

    if (Object.keys(updates).length === 0) {
      setStatus({ type: 'error', message: 'No changes provided.' });
      setCredLoading(false);
      return;
    }

    const { error } = await supabase.auth.updateUser(updates);
    setCredLoading(false);

    if (error) {
      setStatus({ type: 'error', message: error.message });
    } else {
      if (updates.email) {
        setStatus({
          type: 'success',
          message: 'Credentials change initiated. We have sent verification links to both your old and new emails to confirm.'
        });
      } else {
        setStatus({ type: 'success', message: 'Password updated successfully!' });
        setNewPassword('');
        setConfirmPassword('');
      }
    }
  };

  const handleAddAdminEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdminEmail) return;
    
    setAdminLoading(true);
    setStatus(null);

    const { error } = await supabase
      .from('admin_users')
      .insert([{ email: newAdminEmail }]);

    setAdminLoading(false);

    if (error) {
      setStatus({ type: 'error', message: error.message });
    } else {
      setStatus({ type: 'success', message: `Authorized email "${newAdminEmail}" successfully!` });
      setNewAdminEmail('');
      fetchAdmins();
    }
  };

  const handleRevokeAdmin = async (email: string) => {
    if (email === currentUserEmail) {
      alert('You cannot revoke your own admin access.');
      return;
    }

    if (!confirm(`Are you sure you want to revoke admin access for: ${email}? This user will instantly lose database modify access.`)) return;
    
    setStatus(null);
    const { error } = await supabase
      .from('admin_users')
      .delete()
      .eq('email', email);

    if (error) {
      setStatus({ type: 'error', message: error.message });
    } else {
      setStatus({ type: 'success', message: `Revoked admin access for: ${email}` });
      fetchAdmins();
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
      {/* Header */}
      <div>
        <h1 className="font-display text-headline-lg font-black text-on-surface">
          Control Panel
        </h1>
        <p className="text-on-surface-variant dark:text-gray-400 font-mono text-xs uppercase">
          Manage website profiles, admin authorization coordinates, and profile credentials
        </p>
      </div>

      {/* Tabs Navigation */}
      <div className="flex border-b border-outline-variant/30 gap-sm pb-base">
        <button
          onClick={() => { setActiveTab('website'); setStatus(null); }}
          className={`flex items-center gap-xs px-md py-xs rounded-lg text-xs font-mono uppercase font-bold tracking-wider transition-all select-none border ${
            activeTab === 'website'
              ? 'bg-primary border-primary text-white'
              : 'border-outline-variant/30 text-on-surface-variant hover:bg-surface-container-high'
          }`}
        >
          <Settings className="w-4 h-4" /> Website Settings
        </button>

        <button
          onClick={() => { setActiveTab('account'); setStatus(null); }}
          className={`flex items-center gap-xs px-md py-xs rounded-lg text-xs font-mono uppercase font-bold tracking-wider transition-all select-none border ${
            activeTab === 'account'
              ? 'bg-primary border-primary text-white'
              : 'border-outline-variant/30 text-on-surface-variant hover:bg-surface-container-high'
          }`}
        >
          <User className="w-4 h-4" /> Admin Credentials
        </button>

        <button
          onClick={() => { setActiveTab('admins'); setStatus(null); }}
          className={`flex items-center gap-xs px-md py-xs rounded-lg text-xs font-mono uppercase font-bold tracking-wider transition-all select-none border ${
            activeTab === 'admins'
              ? 'bg-primary border-primary text-white'
              : 'border-outline-variant/30 text-on-surface-variant hover:bg-surface-container-high'
          }`}
        >
          <Users className="w-4 h-4" /> Administrators List
        </button>
      </div>

      {/* Status Notifications */}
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

      {/* Tab 1: Website Settings */}
      {activeTab === 'website' && (
        <form onSubmit={handleSaveWebsiteSettings} className="space-y-lg">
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
              <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Google Maps Embed link</label>
              <input
                type="text"
                value={googleMapsEmbed}
                onChange={(e) => setGoogleMapsEmbed(e.target.value)}
                placeholder="https://google.com/maps/embed/..."
                className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
              />
            </div>
          </div>

          {/* About Bento Info */}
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
      )}

      {/* Tab 2: Account Settings */}
      {activeTab === 'account' && (
        <form onSubmit={handleUpdateCredentials} className="space-y-lg">
          <div className="bg-white dark:bg-surface-container-low p-lg rounded-xl border border-outline-variant/30 shadow-sm space-y-md">
            <h2 className="font-display text-lg font-bold text-on-surface border-b border-outline-variant/20 pb-xs uppercase tracking-wider font-mono">
              Change Login Credentials
            </h2>

            <div className="flex flex-col gap-xs">
              <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Email Address</label>
              <input
                type="email"
                required
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
              />
              <span className="text-[10px] text-on-surface-variant font-mono">Current Email: {currentUserEmail}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-sm">
              <div className="flex flex-col gap-xs">
                <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">New Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
                />
              </div>

              <div className="flex flex-col gap-xs">
                <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Confirm Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={credLoading}
            className="bg-primary text-white font-mono text-xs uppercase tracking-widest font-bold px-lg py-md rounded-lg hover:bg-primary/90 transition-all active:scale-95 flex items-center gap-xs shadow-md disabled:opacity-75"
          >
            {credLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" /> Updating...
              </>
            ) : (
              <>
                <Save className="w-5 h-5" /> Update Credentials
              </>
            )}
          </button>
        </form>
      )}

      {/* Tab 3: Administrators List */}
      {activeTab === 'admins' && (
        <div className="space-y-lg">
          {/* Pre-authorize New Admin Form */}
          <form onSubmit={handleAddAdminEmail} className="bg-white dark:bg-surface-container-low p-lg rounded-xl border border-outline-variant/30 shadow-sm space-y-md">
            <h2 className="font-display text-lg font-bold text-on-surface border-b border-outline-variant/20 pb-xs uppercase tracking-wider font-mono">
              Pre-Authorize Administrator
            </h2>
            <p className="text-xs text-on-surface-variant dark:text-gray-400">
              Input a custom email to authorize admin access. Once added, a user signing up with this email will be linked as a site administrator.
            </p>
            
            <div className="flex gap-md items-end max-w-md">
              <div className="flex-1 flex flex-col gap-xs">
                <label className="font-mono text-xs text-on-surface-variant uppercase font-bold">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="admin-member@example.com"
                  value={newAdminEmail}
                  onChange={(e) => setNewAdminEmail(e.target.value)}
                  className="w-full bg-white dark:bg-black border border-outline-variant/30 rounded-lg px-md py-xs text-sm focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
                />
              </div>
              <button
                type="submit"
                disabled={adminLoading}
                className="bg-primary text-white font-mono text-xs uppercase tracking-wider font-bold px-md py-xs rounded-lg hover:bg-primary/90 transition-all active:scale-95 flex items-center gap-xs disabled:opacity-75 select-none"
              >
                {adminLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />} Authorize
              </button>
            </div>
          </form>

          {/* Admins List Table */}
          <div className="bg-white dark:bg-surface-container-low p-lg rounded-xl border border-outline-variant/30 shadow-sm space-y-md">
            <h2 className="font-display text-lg font-bold text-on-surface border-b border-outline-variant/20 pb-xs uppercase tracking-wider font-mono">
              Authorized Administrators
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-outline-variant/30 text-on-surface-variant dark:text-gray-400 font-mono uppercase text-xs">
                    <th className="py-xs px-sm">Email</th>
                    <th className="py-xs px-sm">Registration Status</th>
                    <th className="py-xs px-sm text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/20">
                  {adminUsers.map((admin) => (
                    <tr key={admin.email} className="hover:bg-surface-container-low dark:hover:bg-black/10 transition-colors">
                      <td className="py-md px-sm font-bold text-on-surface">{admin.email}</td>
                      <td className="py-md px-sm">
                        <span
                          className={`font-mono text-[9px] uppercase font-bold px-sm py-base rounded-full ${
                            admin.id
                              ? 'bg-green-50 text-green-700 dark:bg-green-950/20'
                              : 'bg-amber-50 text-amber-700 dark:bg-amber-950/20'
                          }`}
                        >
                          {admin.id ? 'Registered' : 'Invited (Pending signup)'}
                        </span>
                      </td>
                      <td className="py-md px-sm text-right">
                        <button
                          onClick={() => handleRevokeAdmin(admin.email)}
                          disabled={admin.email === currentUserEmail}
                          className={`text-red-500 hover:text-red-700 p-xs transition-colors inline-block disabled:opacity-30`}
                          title={admin.email === currentUserEmail ? "Cannot revoke your own access" : "Revoke admin permissions"}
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
        </div>
      )}
    </div>
  );
}
