-- Hotel Ashutosh — Persistent Rate Limiting for Vercel + Supabase
-- Migration: enquiry_rate_limits table + atomic check_enquiry_rate_limit() RPC

CREATE TABLE IF NOT EXISTS public.enquiry_rate_limits (
  key TEXT PRIMARY KEY,
  window_start TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  request_count INTEGER NOT NULL DEFAULT 1
);

ALTER TABLE public.enquiry_rate_limits ENABLE ROW LEVEL SECURITY;

-- No public/anon policies: only service_role (server-side API) can access this table.

CREATE OR REPLACE FUNCTION public.check_enquiry_rate_limit(
  p_key TEXT,
  p_window_seconds INTEGER DEFAULT 900,
  p_max_requests INTEGER DEFAULT 5
)
RETURNS TABLE(allowed BOOLEAN, remaining INTEGER)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_now TIMESTAMPTZ := NOW();
  v_window_start TIMESTAMPTZ;
  v_count INTEGER;
BEGIN
  INSERT INTO public.enquiry_rate_limits (key, window_start, request_count)
  VALUES (p_key, v_now, 1)
  ON CONFLICT (key) DO UPDATE
  SET
    window_start = CASE
      WHEN enquiry_rate_limits.window_start + make_interval(secs => p_window_seconds) <= v_now
      THEN v_now
      ELSE enquiry_rate_limits.window_start
    END,
    request_count = CASE
      WHEN enquiry_rate_limits.window_start + make_interval(secs => p_window_seconds) <= v_now
      THEN 1
      ELSE enquiry_rate_limits.request_count + 1
    END
  RETURNING enquiry_rate_limits.window_start, enquiry_rate_limits.request_count
  INTO v_window_start, v_count;

  allowed := v_count <= p_max_requests;
  remaining := GREATEST(0, p_max_requests - v_count);
  RETURN NEXT;
END;
$$;
