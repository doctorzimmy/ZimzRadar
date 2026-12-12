# Project constitution

- Just radar. The map is the product, not a vehicle for selling anything else.
- No advertisements, recurring charges, in-app purchases, premium tiers, accounts, analytics SDKs, advertising IDs or location history collection.
- The PWA stays free. An optional native edition may have a nominal one-time price to cover distribution; no feature is reserved for paying users.
- Ask permission for location; provide an equally useful pan/zoom fallback if denied.
- Treat location as transient, device-side data. Be transparent about third-party tile providers receiving network requests and map extent.
- Distinguish measured radar from model predictions; never label a prediction as an observation.
- Make timestamps, errors, stale data and coverage gaps visible. Radar is not a severe-weather alert system.
- Respect attribution, caching policies and public infrastructure. Do not promise unlimited free external services.
- Aim for publicly available, openly licensed code; obtain owner approval of the specific license before release. No copying proprietary branding or algorithms.

## Feature restraint and field-testing policy

- A feature will not be added merely because it can be added. It must solve an identifiable problem that cannot adequately be solved using existing functionality.
- Success means obtaining useful radar information quickly, not maximizing screen time.
- One consistent reflectivity palette for observations and modeled forecasts. No precipitation-type classification, rain/snow toggle, or unrelated weather layers.
- v0.3.0 is the owner-accepted field-testing baseline as of December 12, 2026. Freeze feature development; address demonstrated defects or material reliability, accuracy, privacy or security issues. Keep experimental work separate from the field baseline.
- TightWad Software is provisional developer branding only. No claim of business registration, trademark clearance or Apple approval. Preserve the original README manifesto.

Corporate branding and philosophy: [TightWad Software manifesto](TIGHTWAD-MANIFESTO.md). Native pricing remains undecided; the manifesto's nominal recurring fee provision is a possible future policy, not a change to the free PWA or the currently approved project constitution.
