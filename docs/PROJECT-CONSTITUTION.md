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
