# Deltum website

Static GitHub Pages site for Deltum. No build step or runtime dependencies.

To preview locally, run `python3 -m http.server 8000` from this directory and open <http://localhost:8000/>. The Dinner Split demo runs in the browser and does not submit or store its inputs.

## App Store

The homepage links to [Deltum on the App Store](https://apps.apple.com/app/id6839977678) without forcing a storefront. The black English [download badge](https://toolbox.marketingtools.apple.com/api/badges/download-on-the-app-store/black/en-us?size=250x83) is hosted locally in `assets/app-store-badge.svg`. Keep Apple's artwork unchanged and follow the [badge guidelines](https://developer.apple.com/app-store/marketing/guidelines/).

## Product assets

Source repository: `../delta-builder`. The site icon is copied from `site/assets/deltum-icon.svg`; the palette comes from `docs/brand-system/BRAND_GUIDELINES.md`.

The homepage introduction is Hum a Skyline (0:27). The hero links to `#intro-video`, and existing `#skyline` links go straight to the same player. The web copy is `assets/video/hum-a-skyline.mp4` (720 × 1280, H.264/AAC, fast-start). The WebP poster is frame 717 at 30 fps. Keep the 9:16 aspect ratio, native controls, duration and text description in sync when replacing the clip. The older files remain available for direct links.

The homepage screenshots are cropped and converted to WebP from `packages/DeltaBuilderKit/Tests/DeltaBuilderKitTests/__Snapshots__/AppStoreSnapshotTests/`:

| Web asset | Source snapshot | Crop (from top left) |
| --- | --- | --- |
| `assets/packing-checklist.webp` | `generateLiveInteractiveCardSnapshots.liveCard_packingChecklist_light_430x932.png` | 860 × 1120 |
| `assets/world-clock.webp` | `generateLiveInteractiveCardSnapshots.liveCard_worldClock_dark_430x932.png` | 860 × 980 |
| `assets/app-hub.webp` | `generateBrandAndAppStoreSnapshots.ios_appHubGrid_430x932.png` | 1290 × 996 |
