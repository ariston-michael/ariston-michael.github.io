# Integrated Ariston OS NFC contact card

The selected implementation is Claude’s dedicated `components/card` window at **`/card/`**, integrated with Codex’s portfolio and the Next.js 16.4.5 security upgrade on `feature/ariston-os-integration`. This supersedes the parallel-branch integration advice. The published NFC URI is `https://ariston-michael.github.io/card/` (trailing slash), encoded as an NDEF URI record. The authorized portrait release is now live; see RELEASE.md for its exact SHA/run.

## Source and layout

- `app/card/page.tsx`: server-rendered route, canonical/Open Graph/Twitter metadata, telephone auto-detection disabled, navy theme color `#20364e`, safe-area viewport.
- `components/card/AristonCard.tsx`: independent desktop/window, one focusable `main#main`, owner-approved portrait (with an accessible placeholder fallback), five tap-friendly actions and education details. No portfolio navigation. Client JavaScript supports the optional live portrait and shared minimize/maximize/close/reopen controls.
- `components/card/LivePortrait.tsx`: optional silent loop over the photo, without overlay controls. Not rendered under reduced motion, without JavaScript, or when `public/media/ariston-portrait.mp4` is absent at build time.
- `components/card/PixelArt.tsx`: original pixel renderer, avatar and icons. The placeholder is generic art, not a likeness; a visible label accompanies its accessible name.
- `components/card/card.module.css`: scoped card layout, 60–64px actions, focus/forced-color/reduced-motion handling. No perpetual sparkle/blink or boot animation.
- `app/tokens.css`: shared navy/grid/cream/sage/blue/beige/ink and system display/body fonts; both portfolio/global and card/scoped styles use them. The root layout supplies only reset/tokens/skip link, not a persistent header or background controller. The card paints its own static grid.
- `lib/card.ts`: profile, approved contact constants imported from portfolio content/site modules, public link list and vCard builder.

The public `components/card` barrel retains `AristonCard`, `PixelArt`, `PixelAvatar`, `PixelIcon`, `buildVCard`, `cardLinks`, `cardProfile`, `cardPath`, `vCardPath`, and `portraitPublicPath` exports. Portfolio contact/navigation links go to `/card/`; its Visit Portfolio action returns to `/` in place.

## Portrait

The owner-approved portrait is present as `public/images/ariston-profile.webp` (640×640, 20,124 bytes, no embedded metadata). It is an edited version of the owner's photo, described under Live portrait below; the original 1254×1254 PNG at `/Users/aristonmichael/stellar-portfolio/assests/portraits/my-photo.png` remains local and is not committed. `MEDIA_MANIFEST.md` records checksums for this photo, the clip and the photo they replaced. The page checks `public/images/ariston-profile.webp` at build time and otherwise renders the labeled placeholder without requesting a missing image. Add only an owner-approved square portrait (suggested 640×640 WebP under 60 KB), then rebuild and verify alt text, crop and responsive behavior. `portraitSrc={null}` forces the placeholder. Do not use an NFC keychain/product photo or invent a likeness.

### Live portrait (2026-12-28)

The portrait's black circular surround was replaced with plain grey, and `public/media/ariston-portrait.mp4` (640×640, 5 s, H.264, no audio) loops over it. The background edit and motion are AI-generated with Higgsfield from the owner's own photo at the owner's request. The still is the clip's first frame, so the two line up. Replace both files together.

## One canonical vCard

`app/card/ariston-michael.vcf/route.ts` declares `dynamic = "force-static"`. The build writes **`out/card/ariston-michael.vcf`**; no application server runs on GitHub Pages. `buildVCard()` produces vCard 3.0 with CRLF, escaped text and UTF-8-safe 75-octet folding:

- Ariston Michael, approved email, Sheridan College, truthful student title/degree/specialization.
- Labeled Portfolio, LinkedIn and GitHub URLs.
- No phone number or photo.

The Save Contact anchor uses `download="ariston-michael.vcf"` and `type="text/vcard"`. The preview server serves the `.vcf` extension as `text/vcard`; build-time handler headers do not configure the hosting provider. Browser downloads and static file contents are tested, and the live server returns `text/x-vcard`. Native iOS/Android address-book import remains a physical-device check.

The superseded `public/ariston-michael.vcf`, its Git line-ending attribute and unused global card CSS were removed only after the combined local suite passed. Export and browser guards require the old `/ariston-michael.vcf` endpoint to be absent. The sitemap includes `/card/`.

## Verification

Run locked install, lint, strict types, default production build, `check:export`, release guards and the combined Playwright suite against `out/`. It retains both agents’ useful coverage: 320–2560px, short phone layouts, approved destinations, actual skip focus/keyboard order, no-JavaScript, reduced motion, WCAG scans, portrait fallback, metadata, vCard contents and downloads across available engines. See `VALIDATION.md` for executed results and Lighthouse measurements; no merge or deployment is implied.

## Window controls (2026-12-29)

The card uses the shared `WindowFrame` and `WindowControls`, preserving its standalone `main#main` and static vCard. Minimize hides content, maximize fills the viewport, Escape restores and close leaves a Reopen contact.card button. Controls are hidden without JavaScript. A shared computer mark replaces the old brand mark; link arrows and the decorative blue ghost window are removed.
