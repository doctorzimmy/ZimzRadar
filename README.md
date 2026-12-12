# **ZimzRadar**

*A cheap bastard building a weather app for other cheap bastards.*

I got tired of paying people to show me publicly available weather data. I also got tired of watching advertisements to find out whether I was about to get wet.

So I built my own damn radar app.

No ads. No subscriptions. No tracking. No premium tier.

Just radar.

**The only thing we want to see approaching your location is precipitation. Not a recurring charge to your credit card.**

---

**A TightWad Software project** (provisional developer branding).

[Our corporate manifesto: Maximizing consumer surplus since 2026.](docs/TIGHTWAD-MANIFESTO.md)

## Project status

**Version 0.3.0 — feature-complete field-testing baseline, accepted by the owner on December 12, 2026.** Past (25 observed slots), Future (12 modeled slots), and All (37 slots) are implemented. Owner reports v0.3.0 works perfectly; this is user acceptance, not comprehensive cross-platform testing or forecast-skill validation. Development is frozen during ordinary field use. Only demonstrated defects or material reliability, privacy, security, or accuracy issues justify changes. Standalone iOS location remains deferred; the Safari shortcut works.

## Implemented scope

- Open directly to a zoomable radar map centered on your location, if permitted.
- Animate the previous two hours of observed radar.
- Show the next three hours of forecast reflectivity, clearly distinguished from observations.
- Keep the web version free; consider an optional native iOS edition later.
- No advertising, subscriptions, accounts, analytics, or location history.

Initial geographic coverage: contiguous United States. Radar data may be delayed, missing or inaccurate. Use official National Weather Service information for safety decisions.

## Development

From the repository root, run `python -m http.server 8000` (or `python3 -m http.server 8000`), then open http://localhost:8000. Location access and service workers require HTTPS or localhost. Internet access is required for map and radar imagery.

See [START-HERE.md](START-HERE.md) for project handoff and deployment, [project constitution](docs/PROJECT-CONSTITUTION.md), [radar sources](docs/RADAR-SOURCES.md), [forecast methodology](docs/FORECAST-METHODOLOGY.md), and [privacy](docs/PRIVACY.md).
