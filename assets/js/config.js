/**
 * OUTR Student Portal - Supabase configuration
 *
 * Paste the two values from:
 *   Supabase Dashboard -> Project Settings -> API
 *
 * Both values are PUBLIC by design (they ship to every browser). Data is
 * protected by Row Level Security in supabase/schema.sql, NOT by hiding
 * these keys. Never put the `service_role` key in this file.
 */
window.OUTR_CONFIG = Object.freeze({
  SUPABASE_URL: 'https://ygnfsbguvrdrfatztsqc.supabase.co',
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlnbmZzYmd1dnJkcmZhdHp0c3FjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYxMjQ2OTMsImV4cCI6MjExMTcwMDY5M30.-REN3hXVt-lCAjS_98mXYhNfcshUmwh57pOBx8a1o24',
});
