import { createClient } from '@supabase/supabase-js';
import Constants from 'expo-constants';

// Use environment variables from .env file
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

// Add validation to ensure the variables are set
if (!supabaseUrl || supabaseUrl === 'YOUR_SUPABASE_URL') {
  console.error('Supabase URL not properly configured. Check your .env file.');
}

if (!supabaseAnonKey) {
  console.error('Supabase Anon Key not properly configured. Check your .env file.');
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const fetchData = async () => {
  // Function implementation
};

// Then create a default export object that includes all functions
const api = {
  fetchData,
  // Other functions...
};

export default api; 