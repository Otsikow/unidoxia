-- Record the checkout start-work acknowledgement on the payment row.
-- This file is intentionally not applied by this change. Apply only after review.

ALTER TABLE public.payments
  ADD COLUMN IF NOT EXISTS start_work_requested boolean,
  ADD COLUMN IF NOT EXISTS start_work_requested_at timestamptz,
  ADD COLUMN IF NOT EXISTS start_work_wording_version text;

COMMENT ON COLUMN public.payments.start_work_requested IS
  'True when the student asked UniDoxia to start work at checkout.';
COMMENT ON COLUMN public.payments.start_work_requested_at IS
  'When the start-work request was recorded.';
COMMENT ON COLUMN public.payments.start_work_wording_version IS
  'Version of the checkout start-work wording shown to the student.';
