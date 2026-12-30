# Ariston OS design system

Ariston OS is an original retro digital workspace for Ariston Michael’s portfolio and NFC contact card. This direction supersedes the cosmic and Stage Separation designs. The owner’s described AI Workplace/reference language informs the palette and software-window composition; no reference attachments or AI Workplace source were available in this checkout. No external character is copied.

## Foundations

- Shared foundations live in `app/tokens.css`; the card keeps its own scoped composition and uses the same display/body fonts, palette, squared controls and hard shadows.
- Navy desktop `#20364e` with a quiet 32px blue grid; warm cream `#f7f2e6` app surfaces and dark ink `#263c50`.
- Muted sage `#c7d2b9`, blue `#c4d4df`, and beige `#e9d9b9` title bars; squared borders and small solid offset shadows.
- Heavy system monospace display headings evoke retro software; Arial body text keeps paragraphs readable. No font download or graphics dependency.
- `OSWindow`/`WindowBar` provide consistent app chrome. Window controls minimize content, maximize to the viewport and close to a recoverable reopen button. Escape restores maximized windows; controls are hidden without JavaScript.
- `PixelCompanion` is an original SVG pixel computer with a seedling, not a portrait or third-party character. The NFC card uses the owner-approved optimized portrait; the original pixel avatar remains a clearly labeled fallback.

## Workspace

Persistent document navigation, welcome window, desk-buddy/about panel, pinned internship note, filterable project explorer, experience log, toolkit, about/education/achievements and contact compose a cohesive desktop. All content follows normal document flow. Project filters use actual buttons with pressed state and a result announcement; no-JavaScript shows every project and hides inactive filters. Case studies and 404 recovery use the same typography and paper surfaces.

## Contact edition

`/card/` is a narrow, mobile-first standalone window with name, truthful student role, approved portrait, LinkedIn, GitHub, portfolio and email. Claude’s dedicated card keeps its original pixel avatar/stepped portrait frame, contact icons and five actions. Its blue title bar and cream surface share the portfolio’s tokens; background decorations remain static; the extra blue background window is removed. The avatar is visibly and accessibly labeled as a placeholder, not a likeness. All five actions fit a 390×844 phone before the education panel. Save Contact downloads one generated vCard with verified name, email, education/student title and Portfolio/LinkedIn/GitHub URLs. Importing into an address book remains the phone’s native action. No phone number, fabricated portrait, tracking or remote media.

## Accessibility and responsiveness

44px minimum primary targets, 48–52px card buttons, visible focus, skip link, landmarks, logical headings, adequate contrast and wrap-safe layouts. Desktop columns collapse on tablets/phones; the project grid becomes one column on narrow phones. Browser tests cover 320–2560px and short screens. Motion is limited to hover press feedback and native smooth anchor scrolling; reduced motion removes both. Content and links work without JavaScript.

Media remains constrained by `MEDIA_MANIFEST.md`: AirControl, GridIQ and FireGuard XR loop silently in view with a pause control below each clip and manual playback for reduced motion. Keep GridIQ map credits and the FireGuard sample weather disclosure visible. Concept art is labeled. Physical devices, screen readers and final owner visual approval remain review tasks.
