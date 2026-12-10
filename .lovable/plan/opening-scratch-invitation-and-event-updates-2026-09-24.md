# Opening Scratch Invitation and Event Updates

## Changes

- Use the supplied latitude and longitude values for each venue map and directions link, while keeping the current venue labels and addresses.
- Redesign “Our wedding day” so each ceremony icon sits cleanly between its image and event details, without overlapping awkwardly.
- Replace the inline “Uncover our special day” section with a full-screen opening scratch-card dialog shown when a visitor arrives.
- Reveal the date beneath the scratch layer; once roughly 60% is cleared, animate the invitation away and unlock the wedding page.
- Keep the opening accessible and practical by providing a clear skip/open-invitation action and respecting reduced-motion preferences.
- Remove the old scratch section from the page flow and keep the remaining sections in their current story order.

## Technical details

- Update the canvas scratch calculation to measure transparency and close at a 60% threshold.
- Lock background scrolling while the opening invitation is visible, then restore scrolling after dismissal.
- Use coordinate-based Google Maps embeds and direction URLs for deterministic venue positioning.
- Validate the opening flow, event-card layout, and maps on both mobile and desktop, then check the latest site error report.
