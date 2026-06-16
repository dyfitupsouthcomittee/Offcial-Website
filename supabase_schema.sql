-- ==========================================
-- DYFI Portal Supabase Database Schema
-- ==========================================

-- Enable email validation regex support
-- Check constraint helper for email format validation
-- format: localpart@domain.tld
-- regex: ^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$

-- 1. Create admin_users table (stores authorized admin users)
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID, -- References auth.users(id) once registered
  email TEXT NOT NULL PRIMARY KEY CONSTRAINT email_format CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Helper security function to verify if the current user is an authorized admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.admin_users
    WHERE id = auth.uid()
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 2. Create website_settings table
CREATE TABLE IF NOT EXISTS website_settings (
  id BIGINT PRIMARY KEY DEFAULT 1,
  org_name TEXT NOT NULL DEFAULT 'Democratic Youth Federation of India',
  tagline TEXT NOT NULL DEFAULT 'Organizing Youth for Democracy, Equality, and Social Progress. A vanguard movement dedicated to secularism and social justice.',
  logo_url TEXT DEFAULT '/logo.png',
  office_address TEXT NOT NULL DEFAULT 'DYFI National Committee, New Delhi, India',
  email_address TEXT NOT NULL DEFAULT 'contact@dyfi.in' CONSTRAINT email_format CHECK (email_address ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
  phone_number TEXT NOT NULL DEFAULT '+91-11-23456789',
  google_maps_embed TEXT,
  facebook_url TEXT NOT NULL DEFAULT 'https://facebook.com',
  twitter_url TEXT NOT NULL DEFAULT 'https://twitter.com',
  instagram_url TEXT NOT NULL DEFAULT 'https://instagram.com',
  youtube_url TEXT NOT NULL DEFAULT 'https://youtube.com',
  about_history TEXT NOT NULL DEFAULT 'Founded in Ludhiana on 3rd November 1980, DYFI has been at the forefront of every major youth movement in India for over four decades.',
  about_mission TEXT NOT NULL DEFAULT 'To mobilize, educate, and organize the youth of India against unemployment, illiteracy, and communal forces while fostering a culture of social service and scientific temper.',
  about_vision TEXT NOT NULL DEFAULT 'To build an India where every youth has access to education, employment, and equal opportunities, residing in a truly secular and democratic framework that respects human dignity above all.',
  about_objectives TEXT NOT NULL DEFAULT 'Promoting youth development, advocating for public education rights, fighting unemployment, defending secularism, and providing community service.',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default website settings if not already exists
INSERT INTO website_settings (id) 
VALUES (1) 
ON CONFLICT (id) DO NOTHING;

-- 3. Create events table (Conducted Events)
CREATE TABLE IF NOT EXISTS events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  date DATE NOT NULL,
  venue TEXT NOT NULL,
  category TEXT NOT NULL,
  featured_image_url TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  status TEXT NOT NULL DEFAULT 'Published', -- 'Draft', 'Published', 'Archived'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Create event_gallery table
CREATE TABLE IF NOT EXISTS event_gallery (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Create upcoming_events table
CREATE TABLE IF NOT EXISTS upcoming_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  date DATE NOT NULL,
  time TIME NOT NULL DEFAULT '10:00:00',
  venue TEXT NOT NULL,
  registration_link TEXT,
  banner_url TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  status TEXT NOT NULL DEFAULT 'Published', -- 'Draft', 'Published', 'Archived'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. Create leaders table (Leadership & Members)
CREATE TABLE IF NOT EXISTS leaders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  designation TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'State', -- 'State', 'District', 'Local'
  biography TEXT,
  email TEXT CONSTRAINT email_format CHECK (email IS NULL OR email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
  facebook_url TEXT,
  twitter_url TEXT,
  instagram_url TEXT,
  profile_image_url TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. Create newsletter_subscribers table
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE CONSTRAINT email_format CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 8. Create contact_messages table
CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL CONSTRAINT email_format CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
  phone TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ==========================================
-- Storage Bucket Provisioning (dyfi-media)
-- ==========================================

-- Auto-provision the dyfi-media bucket if it does not exist
INSERT INTO storage.buckets (id, name, public)
VALUES ('dyfi-media', 'dyfi-media', true)
ON CONFLICT (id) DO NOTHING;

-- ==========================================
-- Row Level Security (RLS) Configuration
-- ==========================================

-- Enable RLS on all tables
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE website_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE upcoming_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE leaders ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Disable existing policies if any to avoid duplicates
DROP POLICY IF EXISTS "Allow public read admin_users" ON admin_users;
DROP POLICY IF EXISTS "Allow admin write admin_users" ON admin_users;
DROP POLICY IF EXISTS "Allow public read website_settings" ON website_settings;
DROP POLICY IF EXISTS "Allow admin write website_settings" ON website_settings;
DROP POLICY IF EXISTS "Allow public read events" ON events;
DROP POLICY IF EXISTS "Allow admin write events" ON events;
DROP POLICY IF EXISTS "Allow public read event_gallery" ON event_gallery;
DROP POLICY IF EXISTS "Allow admin write event_gallery" ON event_gallery;
DROP POLICY IF EXISTS "Allow public read upcoming_events" ON upcoming_events;
DROP POLICY IF EXISTS "Allow admin write upcoming_events" ON upcoming_events;
DROP POLICY IF EXISTS "Allow public read leaders" ON leaders;
DROP POLICY IF EXISTS "Allow admin write leaders" ON leaders;
DROP POLICY IF EXISTS "Allow public insert newsletter_subscribers" ON newsletter_subscribers;
DROP POLICY IF EXISTS "Allow admin read/delete newsletter_subscribers" ON newsletter_subscribers;
DROP POLICY IF EXISTS "Allow public insert contact_messages" ON contact_messages;
DROP POLICY IF EXISTS "Allow admin read/delete contact_messages" ON contact_messages;

-- Create policies (checking public read, admin-only writes via public.is_admin())

-- admin_users policies
CREATE POLICY "Allow public read admin_users" ON admin_users FOR SELECT USING (true);
CREATE POLICY "Allow admin write admin_users" ON admin_users FOR ALL USING (public.is_admin());

-- website_settings policies
CREATE POLICY "Allow public read website_settings" ON website_settings FOR SELECT USING (true);
CREATE POLICY "Allow admin write website_settings" ON website_settings FOR ALL USING (public.is_admin());

-- events policies
CREATE POLICY "Allow public read events" ON events FOR SELECT USING (true);
CREATE POLICY "Allow admin write events" ON events FOR ALL USING (public.is_admin());

-- event_gallery policies
CREATE POLICY "Allow public read event_gallery" ON event_gallery FOR SELECT USING (true);
CREATE POLICY "Allow admin write event_gallery" ON event_gallery FOR ALL USING (public.is_admin());

-- upcoming_events policies
CREATE POLICY "Allow public read upcoming_events" ON upcoming_events FOR SELECT USING (true);
CREATE POLICY "Allow admin write upcoming_events" ON upcoming_events FOR ALL USING (public.is_admin());

-- leaders policies
CREATE POLICY "Allow public read leaders" ON leaders FOR SELECT USING (true);
CREATE POLICY "Allow admin write leaders" ON leaders FOR ALL USING (public.is_admin());

-- newsletter_subscribers policies
CREATE POLICY "Allow public insert newsletter_subscribers" ON newsletter_subscribers FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow admin read/delete newsletter_subscribers" ON newsletter_subscribers FOR ALL USING (public.is_admin());

-- contact_messages policies
CREATE POLICY "Allow public insert contact_messages" ON contact_messages FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow admin read/delete contact_messages" ON contact_messages FOR ALL USING (public.is_admin());


-- ==========================================
-- Storage policies for dyfi-media bucket
-- ==========================================

DROP POLICY IF EXISTS "Public Read Access" ON storage.objects;
DROP POLICY IF EXISTS "Admin Upload Access" ON storage.objects;
DROP POLICY IF EXISTS "Admin Modify/Delete Access" ON storage.objects;

-- Allow public read access to uploaded media files
CREATE POLICY "Public Read Access"
ON storage.objects FOR SELECT
USING ( bucket_id = 'dyfi-media' );

-- Restrict uploading to authenticated administrators only
CREATE POLICY "Admin Upload Access"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK ( bucket_id = 'dyfi-media' AND public.is_admin() );

-- Restrict updating and deleting to authenticated administrators only
CREATE POLICY "Admin Modify/Delete Access"
ON storage.objects FOR ALL
TO authenticated
USING ( bucket_id = 'dyfi-media' AND public.is_admin() )
WITH CHECK ( bucket_id = 'dyfi-media' AND public.is_admin() );


-- ==========================================
-- Auth User Trigger: Sync Signups to admin_users
-- ==========================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  -- If this is the very first user in the auth.users system, automatically set them as admin
  IF (SELECT COUNT(*) FROM auth.users) = 1 THEN
    INSERT INTO public.admin_users (id, email)
    VALUES (NEW.id, NEW.email)
    ON CONFLICT (email) DO UPDATE SET id = NEW.id;
  ELSE
    -- For subsequent users, only link them if their email has been pre-authorized in the admin_users table
    UPDATE public.admin_users
    SET id = NEW.id
    WHERE email = NEW.email;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Bind trigger to auth.users inserts
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ==========================================
-- Post-Setup: Sync Existing Users
-- ==========================================

-- Populate admin_users with existing auth.users (if any) so developer/admin isn't locked out during migration
INSERT INTO admin_users (id, email)
SELECT id, email FROM auth.users
ON CONFLICT (email) DO UPDATE SET id = EXCLUDED.id;
