# Deltum website

Static GitHub Pages site for Deltum. No build step or runtime dependencies.

To preview locally, run `python3 -m http.server 8000` from this directory and open <http://localhost:8000/>. The homepage examples run locally in the browser. Split Bill, Packing Checklist and World Clock keep edits only while the page is open. The clock uses today's date in Tokyo and the browser's time zone database.

`assets/skyline.js` draws two canvases. The Play the skyline button schedules a 12-second melody with Web Audio and reveals the foreground towers in time with the notes. It never requests microphone permission. Reduce Motion keeps the skyline still. With JavaScript off, `assets/dusk.webp` shows the finished scene, the film appears inline and Split Bill is read-only.

Before publishing, check both phone and desktop layouts. Play and stop the melody, open and close the film, check that five people split $268 into $53.60 each, add and remove a packing item and check the previous-day label at midnight Tokyo time.

## App Store

The homepage links to [Deltum on the App Store](https://apps.apple.com/app/id6839977678) without forcing a storefront. The black English [download badge](https://toolbox.marketingtools.apple.com/api/badges/download-on-the-app-store/black/en-us?size=250x83) is hosted locally in `assets/app-store-badge.svg`. Keep Apple's artwork unchanged and follow the [badge guidelines](https://developer.apple.com/app-store/marketing/guidelines/).

## Product assets

Source repository: `../delta-builder`. The site icon is copied from `site/assets/deltum-icon.svg`; the palette comes from `docs/brand-system/BRAND_GUIDELINES.md`.

The homepage introduction is Hum a Skyline (0:27). The Watch film link opens the player in a native dialog. Both `#intro-video` and `#skyline` open the film directly. The web copy is `assets/video/hum-a-skyline.mp4` (720 × 1280, H.264/AAC, fast-start). The WebP poster is frame 717 at 30 fps. Keep the 9:16 aspect ratio, native controls, duration and text description in sync when replacing the clip. The older files remain available for direct links.

The homepage uses the App Hub screenshot. The two previous examples remain available at their original URLs. All three are cropped and converted to WebP from `packages/DeltaBuilderKit/Tests/DeltaBuilderKitTests/__Snapshots__/AppStoreSnapshotTests/`:

| Web asset | Source snapshot | Crop (from top left) |
| --- | --- | --- |
| `assets/packing-checklist.webp` | `generateLiveInteractiveCardSnapshots.liveCard_packingChecklist_light_430x932.png` | 860 × 1120 |
| `assets/world-clock.webp` | `generateLiveInteractiveCardSnapshots.liveCard_worldClock_dark_430x932.png` | 860 × 980 |
| `assets/app-hub.webp` | `generateBrandAndAppStoreSnapshots.ios_appHubGrid_430x932.png` | 1290 × 996 |
