# Architecture
- Keep year-end amounts and deadline in `src/config/campaign.ts`; derive both displayed currencies from that configuration to prevent inconsistent fundraising totals.
- Keep the December deadline goal and crucial annual goal distinct, with their source currency independent of building totals; corrections must not reinterpret unrelated amounts.
- Store video destinations per language in campaign configuration and remount the player on language changes to stop the previous playback.
- Keep the year-end campaign isolated under `src/components/year-end`; preserve the earlier landing components for other campaigns.
- Only offer payments through verified configured destinations; never simulate transactions or recurring enrollment.
- Resolve recurring destinations by page language, not selected currency, so language-restricted links cannot leak through currency controls; keep devotional gift amounts in campaign configuration.
- Keep Netlify contact field names aligned with `public/__forms.html`, and reject preview submission attempts rather than treating static page responses as accepted contacts.
- Route both campaign contact forms through the shared submission helper so validation and hosting safeguards remain consistent.
- Use Embla for the hero photo carousel with fixed foreground content, pause controls and reduced-motion support; resolve new CDN photo pointers against the published Lovable origin so Netlify can load them too.
