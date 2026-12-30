# Publication media manifest — 2026-11-14

The owner explicitly authorised publishing owner-created FireGuard XR media in the Stage Separation release request. That approval does not establish reuse permission for third-party map imagery or forest photographs. No such permission was supplied, so the release excludes them rather than guessing attribution or ownership.

## Only FireGuard asset approved for the static publication

| Path under public/ | Provenance | Dimensions / bytes | SHA-256 | Rights decision |
| --- | --- | --- | --- | --- |
| `media/projects/fireguard-xr/fireguard-simulation-1120.jpg` | Existing crop of the owner-created 3D simulation from `FireGuardXR.mov`, source time 0:10 | 1120×640 / 45,366 bytes | `210c5c88324b21672805c25a7bc8635a3c555abd0f8d1fb8b36a1af4271fe967` | Owner authorises publication; visually inspected crop contains rendered low-poly trees and embers, no map tiles, surrounding UI or photographic forest backdrop |

The bytes of this crop are unchanged. Source recording provenance from the supplied feature: 2026-03-08, HEVC 3024×1792, 97.6s, source SHA-256 prefix `93e53e5b0fe8a34d`. This is genuine app media, not Chicken Shooter footage. No scientific accuracy, performance or provider claim is inferred from it.

## Withheld files — removed from public/ and forbidden in out/

| File | Previous SHA-256 prefix | Reason |
| --- | --- | --- |
| `fireguard-demo-1280.mp4` | `bb9b4f231ba72f9b` | Wider recording includes unidentified map imagery and the photographic backdrop |
| `fireguard-dashboard-1600.jpg` | `c80179610854b87c` | Includes both map imagery and unidentified forest photograph |
| `fireguard-forecast-analysis-1600.jpg` | `cef5e891a2f0fdca` | Wider interface/background rights unresolved |
| `fireguard-analytics-1600.jpg` | `0c08137e2db25530` | Wider interface/background rights unresolved |

Removing HTML references alone would leave files downloadable. These four files are deleted from the publication source, the export checker rejects their presence, and browser checks require their URLs to return 404. Historical Git commits are preserved; no history rewrite or claim of erasing earlier review branches is made. Video playback is not part of this release; the viewer capability may be used later with a separately reviewed safe recording.

## Original art and outstanding media

`components/showcase/Sketch.tsx` supplies original labelled schematics for AirControl, Seneca Energy, both hackathon event cards and Chicken Shooter. No real event photos or genuine game recording/public play URL were supplied. No FireGuard media is passed to the game. Devpost remains an owner-supplied profile link with unverified submissions.

Before reintroducing wider FireGuard screenshots/video, identify the map provider and required attribution, establish photographic reuse permission or replace/redact the imagery throughout every included frame, inspect the resulting assets, and record new source times/checksums. Do not restore the withheld filenames or weaken the export guard without a reviewed rights decision.

## Owner-approved contact portrait — 2026-11-26

Source: `/Users/aristonmichael/stellar-portfolio/assests/portraits/my-photo.png`, valid nonempty PNG, 1254×1254 RGB, 1,931,193 bytes. The owner explicitly supplied/approved this portrait for the card and deployment. This is not the NFC keychain image. Source remains uncommitted and untouched.

First published derivative, replaced on 2026-12-28 by the files below: `public/images/ariston-profile.webp`, 640×640, 29,492 bytes, SHA-256 `d88c4fe46c1df1e45b8400bcca253660cad66d2a69bf8c3391e85b7c9e3030af`. Sharp WebP quality 82/effort 6, orientation normalization, proportional inside resize, no crop/stretch/facial edits and no EXIF. The existing square card frame uses centered `object-fit: cover`; because source/output/frame are square, no additional facial cropping or distortion is introduced. Alt text: “Portrait of Ariston Michael”.

## Contact portrait with plain background and motion — 2026-12-28

| Path under public/ | Provenance | Dimensions / bytes | SHA-256 |
| --- | --- | --- | --- |
| `images/ariston-profile.webp` | The portrait above with its black circular surround replaced by plain grey and slightly wider framing | 640×640 / 20,124 bytes | `2992028ae4a672e156f7309565e03260e95d09dc79d91f98b59211d216561dc9` |
| `media/ariston-portrait.mp4` | Motion generated from the same portrait; 5 s loop, H.264, no audio track | 640×640 / 262,980 bytes | `10ec35fe371c8719b6802a9d00d854de00350df22a4f2a1d99c30038310024f2` |

Both files are AI-edited with Higgsfield from the owner's own photo at the owner's request, so the no-crop and no-facial-edit statement above covers only the replaced file. Neither contains EXIF or location metadata. The square card frame and alt text are unchanged. Replace both files together; see `CARD_INTEGRATION.md`.

## Project demos — 2026-12-29

- The owner selected [BearHacks 2026 AirFlow](https://youtu.be/0VTlIwGt77s), uploaded by Nathan Serrano, for AirControl. The silent preview joins 1.3–5.3s and 32–42.2s from the video-only stream. The poster shows both hands and laptop. The full source stays outside the site.
- [GridIQ](https://gridiq-five.vercel.app/) captured at 1280×720 in Chrome with map credits intact. The portfolio displays the entire frame and repeats the credits below.

SHA-256 under public/media/projects
- `aircontrol/gestures.mp4` — `6a878b01249d8f1b642ccb0f8b5ae1c81e1ed4c4b9cb255f6a9c7424a0a191f9`
- `aircontrol/gestures.webm` — `89d05a37a3b6c41a4ea5490c23089b4dc10f0d733bfcf37c41dd7a3c3a2d724b`
- `aircontrol/poster.jpg` — `fc6ba4ac904d82686e0f5157f1382d2d1ff3612d1660b7f34ae9c73b55dbf47b`
- `gridiq/dashboard.webp` — `b61219f7f6e9bf0901cba9dc913903018187f559508711daf1394ed4480885b7`

## GridIQ and FireGuard XR walkthroughs — 2026-12-30

Silent H.264/VP9 loops, 1280×720, made at the owner's request to match the AirControl card.

- **GridIQ (14 s):** the map segment is real frames of the [live site](https://gridiq-five.vercel.app/), stepped through its own fly-to animation, with Mapbox/OpenStreetMap credits in frame and repeated below. The City Model segment is the repository's own code and facility data running locally. `gridiq/dashboard.webp` is no longer referenced.
- **FireGuard XR (13 s):** the repository's own frontend, backend and risk model running locally on fixed sample weather, labelled "Sample weather data" in the clip and caption. The unlicensed forest wallpaper, map panel and news feed are excluded, so the earlier rights decision stands. Displayed scores, including Prediction Confidence, are app output and not accuracy claims.

SHA-256 under public/media/projects
- `gridiq/walkthrough.mp4` — `e776ad58f6d4ee6a1828b2a3feacad9816c735409b9b686f12babf12d5cbeaa5`
- `gridiq/walkthrough.webm` — `f34479ae86b19981f2e8d4e7688191fd0aa31da862c5df6aee47f34b3161c03e`
- `gridiq/poster.jpg` — `eb22a9a2b4b85297423b5bd9559cc2f0bcdc6b9820a6288b97e49b5bde86ee19`
- `fireguard-xr/walkthrough.mp4` — `322b322c4c43003b4ac99923264512fe63d2a9228a76f8a3d6d8c1465db2e5d2`
- `fireguard-xr/walkthrough.webm` — `fe0a52f74dbe669e02a4e5c902629f5d24da19cdd219dfde6caec029c62fbb71`
- `fireguard-xr/walkthrough-poster.jpg` — `05d6b86060802866bb87f83350e5fc023aaa67d6a3f301752443a4e065dd933e`

## Chicken Shooter gameplay — 2026-12-30

Silent H.264/VP9 loop, 1280×720, 18 s, made at the owner's request. It is real gameplay from the owner's Roblox place 111628702387637, recorded in Roblox Studio, cropped to 16:9 and cut from levels 1, 5 and 6. The game's own Studio test tools flew the ship and unlocked later levels, ships and weapons. No audio or player names are included.

SHA-256 under public/media/projects
- `chicken-shooter/gameplay.mp4` — `a0045ae0400ddc7d832199257fce7c87494b37d7e667a9883941c433e411785a`
- `chicken-shooter/gameplay.webm` — `05c8c63d7d86e3dfb06b0a22b4f3895e96bf656db2278e83ab4b7f83499f00ce`
- `chicken-shooter/poster.jpg` — `589f3a513936a0cc344ebec2fa94fd0b00c593c08dc555e0d4e49021fbdabed3`
