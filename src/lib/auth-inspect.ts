(global as any).WebSocket = class {};

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ynlzzqrimoncaadsbrry.supabase.co';
const supabaseAnonKey = 'sb_publishable_tyPp2MP8u8OxUVLAF9DtDQ_Htc_-0Jv';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function run() {
  const email = `test-${Date.now()}@dyfi.in`;
  const password = 'Password123!';

  console.log('Attempting Sign Up for:', email);
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    console.error('Sign Up failed:', error.message);
  } else {
    console.log('Sign Up successful!');
    console.log('User ID:', data.user?.id);
    console.log('Identities:', data.user?.identities);
    console.log('Confirmed At:', data.user?.confirmed_at);
    console.log('Email Confirmed At:', data.user?.email_confirmed_at);
    console.log('User status/meta:', data.user?.user_metadata);
    console.log('Full User Object:', JSON.stringify(data.user, null, 2));
  }
}

run();
