# Architecture
- Keep year-end amounts and deadline in `src/config/campaign.ts`; derive both displayed currencies from that configuration to prevent inconsistent fundraising totals.
- Keep the year-end campaign isolated under `src/components/year-end`; preserve the earlier landing components for other campaigns.
- Only offer payments through verified configured destinations; never simulate transactions or recurring enrollment.
- Keep Netlify contact field names aligned with `public/__forms.html`, and reject preview submission attempts rather than treating static page responses as accepted contacts.
