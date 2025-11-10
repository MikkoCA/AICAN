declare module '@env' {
  export const SUPABASE_URL: string;
  export const SUPABASE_ANON_KEY: string;
  // Add other environment variables here if needed
}

declare module '*.png' {
  const value: any;
  export default value;
} 