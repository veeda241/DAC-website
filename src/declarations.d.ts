declare module '*.png';
declare module '*.jpg';
declare module '*.jpeg';
declare module '*.webp';
declare module '*.mp4';
declare module '*.svg';
declare module '*.gif';

/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_SUPABASE_URL: string
    readonly VITE_SUPABASE_ANON_KEY: string
    readonly VITE_SUPABASE_PUBLISHABLE_KEY?: string
    readonly VITE_GEMINI_API_KEY?: string
}

interface ImportMeta {
    readonly env: ImportMetaEnv
}
