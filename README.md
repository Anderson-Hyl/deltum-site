# Deltum website

Static GitHub Pages site for Deltum. No build step or runtime dependencies.

To preview locally, run `python3 -m http.server 8000` from this directory and open <http://localhost:8000/>. The Dinner Split demo runs in the browser and does not submit or store its inputs.

## TestFlight

The homepage links to the public invite for Deltum’s External Testers group. `assets/testflight.webp` uses Apple’s [TestFlight App Store artwork](https://apps.apple.com/us/app/testflight/id899247664).

## Product assets

Source repository: `../delta-builder`. The site icon is copied from `site/assets/deltum-icon.svg`; the palette comes from `docs/brand-system/BRAND_GUIDELINES.md`.

The introduction uses `assets/video/deltum-intro-web.mp4` (1440 × 810, H.264/AAC, fast-start) and `deltum-intro-poster.webp` (a frame from 1:05). The original `assets/video/deltum-intro.mp4` is kept locally and ignored by Git. When updating the film, regenerate the web copy and poster and check the duration shown in `index.html`.

The homepage screenshots are cropped and converted to WebP from `packages/DeltaBuilderKit/Tests/DeltaBuilderKitTests/__Snapshots__/AppStoreSnapshotTests/`:

| Web asset | Source snapshot | Crop (from top left) |
| --- | --- | --- |
| `assets/packing-checklist.webp` | `generateLiveInteractiveCardSnapshots.liveCard_packingChecklist_light_430x932.png` | 860 × 1120 |
| `assets/world-clock.webp` | `generateLiveInteractiveCardSnapshots.liveCard_worldClock_dark_430x932.png` | 860 × 980 |
| `assets/app-hub.webp` | `generateBrandAndAppStoreSnapshots.ios_appHubGrid_430x932.png` | 1290 × 996 |
