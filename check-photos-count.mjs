import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://rvbguydrvqiodlvaryfo.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ2Ymd1eWRydnFpb2RsdmFyeWZvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODczOTg1ODYsImV4cCI6MjEwMjk3NDU4Nn0.wuPYSwkyGacbB3POyUNHEJNFzuBOP1oL4pcmAG1LKPo';
const supabase = createClient(supabaseUrl, supabaseKey);

async function test() {
  console.log('Fetching photo IDs...');
  const { data, error } = await supabase.from('photos').select('id, caption, eventId');
  console.log('Photos (without url):', data?.length ? `${data.length} photos found` : data);
  console.log('Error:', error);
}

test();
