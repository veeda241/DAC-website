import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'fs';

// 1. Fill in your OLD (Source) project credentials here:
const SOURCE_URL = 'https://iqaaceyybkwjysftphhq.supabase.co';
const SOURCE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlxYWFjZXl5Ymt3anlzZnRwaGhxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODcxNDEyNzMsImV4cCI6MjEwMjcxNzI3M30.mpMGgdJbbbUVIo2LaStUbaU0wC5IC6m_jxU0CfVVbLw';

// 2. We will read your NEW (Destination) project credentials from .env
const envContent = readFileSync('.env', 'utf-8');
const env = {};
envContent.split('\n').forEach(line => {
  const [key, ...val] = line.split('=');
  if (key && val) env[key.trim()] = val.join('=').trim();
});

const DEST_URL = env.VITE_SUPABASE_URL;
const DEST_KEY = env.VITE_SUPABASE_ANON_KEY;

if (SOURCE_URL === 'YOUR_OLD_SUPABASE_URL_HERE') {
  console.error("❌ Please edit this script to add your OLD Supabase URL and Key before running.");
  process.exit(1);
}

const sourceSupabase = createClient(SOURCE_URL, SOURCE_KEY);
const destSupabase = createClient(DEST_URL, DEST_KEY);

async function migratePhotos() {
  console.log("Fetching photos from the old project...");
  const { data: oldPhotos, error: fetchError } = await sourceSupabase
    .from('photos')
    .select('*');

  if (fetchError) {
    console.error("❌ Error fetching from old project:", fetchError);
    return;
  }

  if (!oldPhotos || oldPhotos.length === 0) {
    console.log("No photos found in the old project.");
    return;
  }

  console.log(`Found ${oldPhotos.length} photos. Migrating to the new project...`);

  // We can insert them directly. If they have an 'id' column that clashes, 
  // you might want to remove the 'id' before inserting so the new DB generates fresh IDs.
  // We'll try inserting exactly as-is first.
  const { error: insertError } = await destSupabase
    .from('photos')
    .insert(oldPhotos);

  if (insertError) {
    console.error("❌ Error inserting into new project:", insertError);
  } else {
    console.log("✅ Successfully migrated photos to the new project!");
  }
}

migratePhotos();
