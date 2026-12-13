# Deltum website

Static GitHub Pages site for Deltum. No build step or runtime dependencies.

To preview locally, run `python3 -m http.server 8000` from this directory and open <http://localhost:8000/>. The homepage is a collection of three interactive illustrations. Use the thumbnail buttons to switch scenes. Arrow keys work when the collection has focus. Edits stay in page memory.

- **Hum a Skyline** plays a 12-second score using Web Audio. The buildings rise with the notes. Sound starts only on a click. There is no microphone access. Reduce Motion leaves the illustration still and disables scene transitions.
- **Sofa & Door** lets visitors drag a two-metre sofa in a four-by-three-metre room. With the canvas focused, arrow keys move the sofa. A button toggles between blocked and clear layouts.
- **Petal Bloom** repeats each stroke at eight angles. Clear the sample to start from a blank canvas, undo a stroke or switch among example blooms.

These are hand-built browser illustrations. They do not run an AI model, submit data or request sensor access. `assets/objects.js` contains the canvas primitives and city. `assets/demo.js` handles the room and flower scenes, the audio, navigation and native dialogs. With JavaScript off, the city uses a WebP export of the finished canvas and the product information and film appear inline.

Before publishing, check phone and desktop layouts. Open the film, switch scenes during audio playback, move the sofa into and out of the door swing, and check that a second stroke preserves the first until undo or clear. Test keyboard input and Reduce Motion.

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
