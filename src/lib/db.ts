import { supabase } from './supabase';

export interface WebsiteSettings {
  id: number;
  org_name: string;
  tagline: string;
  logo_url: string | null;
  office_address: string;
  email_address: string;
  phone_number: string;
  google_maps_embed: string | null;
  facebook_url: string;
  twitter_url: string;
  instagram_url: string;
  youtube_url: string;
  about_history: string;
  about_mission: string;
  about_vision: string;
  about_objectives: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  venue: string;
  category: string;
  featured_image_url: string | null;
  is_featured: boolean;
  status: 'Draft' | 'Published' | 'Archived';
  created_at: string;
}

export interface UpcomingEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  registration_link: string | null;
  banner_url: string | null;
  is_featured: boolean;
  status: 'Draft' | 'Published' | 'Archived';
}

export interface Leader {
  id: string;
  name: string;
  designation: string;
  category: 'State' | 'District' | 'Local';
  biography: string | null;
  email: string | null;
  facebook_url: string | null;
  twitter_url: string | null;
  instagram_url: string | null;
  profile_image_url: string | null;
  sort_order: number;
}

// Fallback values
export const DEFAULT_SETTINGS: WebsiteSettings = {
  id: 1,
  org_name: 'Democratic Youth Federation of India',
  tagline: 'Organizing Youth for Democracy, Equality, and Social Progress. A vanguard movement dedicated to secularism and social justice.',
  logo_url: '/logo.png',
  office_address: 'DYFI National Committee, New Delhi, India',
  email_address: 'contact@dyfi.in',
  phone_number: '+91-11-23456789',
  google_maps_embed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.8398462002364!2d77.2139603150826!3d28.634560982417757!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd380fffffff%3A0xe54d3eb42cfd9d!2sNew%20Delhi%2C%20Delhi%2C%20India!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin',
  facebook_url: 'https://facebook.com',
  twitter_url: 'https://twitter.com',
  instagram_url: 'https://instagram.com',
  youtube_url: 'https://youtube.com',
  about_history: 'Founded in Ludhiana on 3rd November 1980, DYFI has been at the forefront of every major youth movement in India for over four decades.',
  about_mission: 'To mobilize, educate, and organize the youth of India against unemployment, illiteracy, and communal forces while fostering a culture of social service and scientific temper.',
  about_vision: 'To build an India where every youth has access to education, employment, and equal opportunities, residing in a truly secular and democratic framework that respects human dignity above all.',
  about_objectives: 'Promoting youth development, advocating for public education rights, fighting unemployment, defending secularism, and providing community service.',
};

export async function getWebsiteSettings(): Promise<WebsiteSettings> {
  try {
    const { data, error } = await supabase
      .from('website_settings')
      .select('*')
      .eq('id', 1)
      .single();

    if (error || !data) {
      return DEFAULT_SETTINGS;
    }
    return { ...DEFAULT_SETTINGS, ...data };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function getEvents(options?: {
  limit?: number;
  category?: string;
  search?: string;
  featuredOnly?: boolean;
}): Promise<Event[]> {
  try {
    let query = supabase
      .from('events')
      .select('*')
      .eq('status', 'Published')
      .order('date', { ascending: false });

    if (options?.limit) {
      query = query.limit(options.limit);
    }
    if (options?.category && options.category !== 'All') {
      query = query.eq('category', options.category);
    }
    if (options?.featuredOnly) {
      query = query.eq('is_featured', true);
    }
    if (options?.search) {
      query = query.ilike('title', `%${options.search}%`);
    }

    const { data, error } = await query;
    if (error) return [];
    return data || [];
  } catch {
    return [];
  }
}

export async function getEventById(id: string): Promise<{ event: Event | null; gallery: string[] }> {
  try {
    const { data: event, error: eventError } = await supabase
      .from('events')
      .select('*')
      .eq('id', id)
      .single();

    if (eventError || !event) {
      return { event: null, gallery: [] };
    }

    const { data: galleryData } = await supabase
      .from('event_gallery')
      .select('image_url')
      .eq('event_id', id);

    const gallery = galleryData ? galleryData.map((g) => g.image_url) : [];

    return { event, gallery };
  } catch {
    return { event: null, gallery: [] };
  }
}

export async function getUpcomingEvents(options?: {
  limit?: number;
  featuredOnly?: boolean;
}): Promise<UpcomingEvent[]> {
  try {
    // Select upcoming events whose date is today or in future
    const today = new Date().toISOString().split('T')[0];
    let query = supabase
      .from('upcoming_events')
      .select('*')
      .eq('status', 'Published')
      .gte('date', today)
      .order('date', { ascending: true });

    if (options?.limit) {
      query = query.limit(options.limit);
    }
    if (options?.featuredOnly) {
      query = query.eq('is_featured', true);
    }

    const { data, error } = await query;
    if (error) return [];
    return data || [];
  } catch {
    return [];
  }
}

export async function getLeaders(category?: 'State' | 'District' | 'Local'): Promise<Leader[]> {
  try {
    let query = supabase.from('leaders').select('*').order('sort_order', { ascending: true });
    if (category) {
      query = query.eq('category', category);
    }
    const { data, error } = await query;
    if (error) return [];
    return data || [];
  } catch {
    return [];
  }
}

export async function subscribeNewsletter(email: string): Promise<{ success: boolean; error?: string }> {
  try {
    const { error } = await supabase
      .from('newsletter_subscribers')
      .insert([{ email }]);

    if (error) {
      if (error.code === '23505') {
        return { success: true }; // Already subscribed
      }
      return { success: false, error: error.message };
    }
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Unknown error' };
  }
}

export async function submitContactMessage(
  name: string,
  email: string,
  phone: string,
  message: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const { error } = await supabase
      .from('contact_messages')
      .insert([{ name, email, phone, message }]);

    if (error) {
      return { success: false, error: error.message };
    }
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Unknown error' };
  }
}
