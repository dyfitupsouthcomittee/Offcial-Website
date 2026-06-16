(global as any).WebSocket = class {};

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://ynlzzqrimoncaadsbrry.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_tyPp2MP8u8OxUVLAF9DtDQ_Htc_-0Jv';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function run() {
  const args = process.argv.slice(2);
  const email = args[0];
  const password = args[1];

  if (!email || !password) {
    console.log('\x1b[31m%s\x1b[0m', 'Error: Missing parameters.');
    console.log('Usage: npx tsx src/lib/create-admin.ts <email> <password>');
    process.exit(1);
  }

  console.log(`Registering account: ${email}...`);
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    console.log('\x1b[31m%s\x1b[0m', `Error creating admin account: ${error.message}`);
  } else {
    console.log('\x1b[32m%s\x1b[0m', 'SUCCESS: Admin account created successfully!');
    console.log('User ID:', data.user?.id);
    console.log('Email:', data.user?.email);
    console.log('Note: If email confirmation is enabled in your Supabase Auth settings, the user must confirm their email before they can sign in.');
  }
}

run();
