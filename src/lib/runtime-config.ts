export type OperatingMode = 'local' | 'connected';

export interface RuntimeConfig {
  mode: OperatingMode;
  supabaseConfigured: boolean;
}

/**
 * Resolves the operating mode from optional Vite environment variables.
 * Defaults to local evaluation mode when cloud configuration is absent.
 */
export function getRuntimeConfig(
  env: Record<string, string | undefined> = import.meta.env,
): RuntimeConfig {
  const url = env.VITE_SUPABASE_URL?.trim();
  const key = env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();
  const supabaseConfigured = Boolean(url && key);

  return {
    mode: supabaseConfigured ? 'connected' : 'local',
    supabaseConfigured,
  };
}
