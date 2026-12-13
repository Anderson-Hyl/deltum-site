# Deltum website

Static GitHub Pages site for Deltum. No build step or runtime dependencies.

To preview locally, run `python3 -m http.server 8000` from this directory and open <http://localhost:8000/>. The homepage is a collection of three interactive illustrations. Use the thumbnail buttons to switch scenes. Arrow keys work when the collection has focus. Edits stay in page memory.

- **Hum a Skyline** plays a 12-second score using Web Audio. The buildings rise with the notes. Sound starts only on a click. There is no microphone access. Reduce Motion leaves the illustration still and disables scene transitions.
- **World Clock** compares half-hour intervals on today's date in Tokyo. The browser's IANA time zone data handles daylight saving in London and New York.
- **Split Bill** redraws the pizza for one to twelve people and shows each person's share rounded to cents.

The geometric artwork is drawn by `assets/objects.js`. The low-resolution thumbnails are rendered from the same scenes. `assets/demo.js` handles navigation, audio, time zones, bill arithmetic and native dialogs. With JavaScript off, the city uses a WebP export of the finished canvas and the product information and film appear inline.

Before publishing, test the film, keyboard navigation, audio interruption when switching scenes, Tokyo midnight, and $48 split five ways ($9.60). Check both phone and desktop sizes.

## App Store

The homepage links to [Deltum on the App Store](https://apps.apple.com/app/id6839977678) without forcing a storefront. The black English [download badge](https://toolbox.marketingtools.apple.com/api/badges/download-on-the-app-store/black/en-us?size=250x83) is hosted locally in `assets/app-store-badge.svg`. Keep Apple's artwork unchanged and follow the [badge guidelines](https://developer.apple.com/app-store/marketing/guidelines/).

## Product assets

Source repository: `../delta-builder`. The site icon is copied from `site/assets/deltum-icon.svg`; the palette comes from `docs/brand-system/BRAND_GUIDELINES.md`.

The homepage introduction is Hum a Skyline (0:27). The Watch film link opens the player in a native dialog. Both `#intro-video` and `#skyline` open the film directly. The web copy is `assets/video/hum-a-skyline.mp4` (720 × 1280, H.264/AAC, fast-start). The WebP poster is frame 717 at 30 fps. Keep the 9:16 aspect ratio, native controls, duration and text description in sync when replacing the clip. The older files remain available for direct links.

The screenshots from the earlier homepage remain at their original URLs. All three are cropped and converted to WebP from `packages/DeltaBuilderKit/Tests/DeltaBuilderKitTests/__Snapshots__/AppStoreSnapshotTests/`:

| Web asset | Source snapshot | Crop (from top left) |
| --- | --- | --- |
| `assets/packing-checklist.webp` | `generateLiveInteractiveCardSnapshots.liveCard_packingChecklist_light_430x932.png` | 860 × 1120 |
| `assets/world-clock.webp` | `generateLiveInteractiveCardSnapshots.liveCard_worldClock_dark_430x932.png` | 860 × 980 |
| `assets/app-hub.webp` | `generateBrandAndAppStoreSnapshots.ios_appHubGrid_430x932.png` | 1290 × 996 |
