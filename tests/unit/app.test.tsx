import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { App } from '@/app/App';
import { getRuntimeConfig } from '@/lib/runtime-config';

describe('getRuntimeConfig', () => {
  it('defaults to local mode when Supabase env vars are absent', () => {
    expect(getRuntimeConfig({})).toEqual({
      mode: 'local',
      supabaseConfigured: false,
    });
  });

  it('switches to connected mode only when both Supabase env vars are non-empty', () => {
    expect(
      getRuntimeConfig({
        VITE_SUPABASE_URL: 'https://example.supabase.co',
        VITE_SUPABASE_PUBLISHABLE_KEY: 'pk_test_example',
      }),
    ).toEqual({
      mode: 'connected',
      supabaseConfigured: true,
    });
  });
});

describe('App foundation shell', () => {
  it('renders Yeter identity and local evaluation mode by default', () => {
    render(<App />);
    expect(screen.getByText('Yeter')).toBeTruthy();
    expect(screen.getByText('Spoken today. Remembered tomorrow.')).toBeTruthy();
    expect(screen.getByText('Mode A — Local Evaluation')).toBeTruthy();
  });
});
