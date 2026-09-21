import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://rvbguydrvqiodlvaryfo.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ2Ymd1eWRydnFpb2RsdmFyeWZvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODczOTg1ODYsImV4cCI6MjEwMjk3NDU4Nn0.wuPYSwkyGacbB3POyUNHEJNFzuBOP1oL4pcmAG1LKPo';
const supabase = createClient(supabaseUrl, supabaseKey);

async function clearBrokenPhotos() {
  console.log('Fetching photo IDs...');
  const { data, error } = await supabase.from('photos').select('id');
  if (error) {
    console.log('Error fetching photos:', error);
    return;
  }
  
  if (data && data.length > 0) {
    console.log(`Deleting ${data.length} photos...`);
    const ids = data.map(p => p.id);
    for (const id of ids) {
      const { error: delError } = await supabase.from('photos').delete().eq('id', id);
      if (delError) console.log('Error deleting', id, delError);
    }
    console.log('Done!');
  } else {
    console.log('No photos to delete.');
  }
}

clearBrokenPhotos();
