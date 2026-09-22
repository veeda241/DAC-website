import { readFileSync } from 'fs';

const envContent = readFileSync('.env', 'utf-8');
const env = {};
envContent.split('\n').forEach(line => {
  const [key, ...val] = line.split('=');
  if (key && val) env[key.trim()] = val.join('=').trim();
});

const supabaseUrl = env.VITE_SUPABASE_URL;
const supabaseAnonKey = env.VITE_SUPABASE_ANON_KEY;

async function main() {
  const res = await fetch(`${supabaseUrl}/rest/v1/team_members?id=eq.33918145-a747-4fb4-af74-a93b8e93d834`, {
    method: 'PATCH',
    headers: {
      'apikey': supabaseAnonKey,
      'Authorization': `Bearer ${supabaseAnonKey}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation'
    },
    body: JSON.stringify({
      skills: ['Editing', 'Data Analytics', 'creativity', 'problem solving', 'critical thinking', 'leadership']
    })
  });
  
  const text = await res.text();
  console.log('Status:', res.status, res.statusText);
  console.log('Response:', text);
}
main();
