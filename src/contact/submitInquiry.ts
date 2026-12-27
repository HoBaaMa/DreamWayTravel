// ─── FRONTEND DEMO SUBMISSION (Phase 5) ────────────────────────────────────────────────────────
// Nothing is sent, stored or emailed. This only simulates network latency after client-side
// validation so the loading and confirmation states can be reviewed.
// Phase 6: replace the body of `submitInquiry` with the real API call and return `{ mode: 'live' }`
// on success. The form reads `mode` to decide which confirmation copy to show, so it never
// claims delivery while this demo is in place.
import type { InquiryPayload } from './inquiry'

export type SubmitResult = { mode: 'demo' } | { mode: 'live'; reference?: string }

export async function submitInquiry(payload: InquiryPayload): Promise<SubmitResult> {
  void payload
  await new Promise((resolve) => setTimeout(resolve, 1100))
  return { mode: 'demo' }
}
