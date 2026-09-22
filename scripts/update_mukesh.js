import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'fs';

const envContent = readFileSync('.env', 'utf-8');
const env = {};
envContent.split('\n').forEach(line => {
  const [key, ...val] = line.split('=');
  if (key && val) env[key.trim()] = val.join('=').trim();
});

const supabaseUrl = env.VITE_SUPABASE_URL;
const supabaseAnonKey = env.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function main() {
  const newSkills = [
    'Editing',
    'Data Analytics',
    'creativity',
    'problem solving',
    'critical thinking',
    'leadership'
  ];

  const { data, error } = await supabase
    .from('team_members')
    .update({ skills: newSkills })
    .eq('id', '33918145-a747-4fb4-af74-a93b8e93d834')
    .select();

  if (error) {
    console.error('Error updating member:', error);
  } else {
    console.log('Successfully updated Mukesh S:', JSON.stringify(data, null, 2));
  }
}
main();
