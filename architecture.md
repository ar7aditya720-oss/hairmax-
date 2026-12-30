# Architecture and Design — Max Hair Artist Unisex Salon

## Product shape
A fast, single-page, static landing site. The HTML contains all public content at first response; browser JavaScript adds the service selector, mobile menu, scroll reveals, and subtle motion. No server, database, or third-party UI framework is required. A small Python static-file server runs in Webdev Preview on the configured port 3000. The page uses native anchor links and direct `tel:`, WhatsApp, Instagram, and Maps-search actions.

## Approved design direction

- **Design movement:** Warm modern salon editorial, taking cues from the reference's premium barber-shop sections and photo-led service storytelling while honoring the real Lalghutwa salon's identity.
- **Core principles:** Real salon photography over generic stock; one-tap conversion above the fold and on mobile; warm premium styling with readable content; and unconfirmed business facts stay visibly unconfirmed.
- **Color philosophy:** Matte charcoal grounds the brand in confidence, gold accents recall the signage and add an unmistakable signature, walnut warmth references the interior, and soft ivory gives long-form service and location content an easy-reading surface.
- **Palette:** Charcoal `#1C1917`, gold `#D4AF37`, walnut `#5C3D2E`, ivory `#FAF9F6`.
- **Layout paradigm:** A dark, photo-led full-width hero transitions into an airy editorial page: offset story image and text, clean service lists, an asymmetrical real-photo gallery, then a split storefront/location block. Content stays in a broad, responsive reading frame rather than a repeated card grid.
- **Signature elements:** The scissors wordmark integrated with “HAIR”; thin gold rules and small uppercase section labels; a circular gold salon-seal motif and warm wood-inspired section accents.
- **Interaction philosophy:** Motion should make the page feel considered, not slow. Anchor navigation remains obvious; phone, WhatsApp, and directions stay easy to reach. Service selectors are native keyboard-operable tabs. Mobile navigation supports Escape and closes after section selection.
- **Animation:** A short hero image reveal and staggered text entrance; restrained scroll-triggered fades/translations for sections; smooth anchor scrolling; small hover lift/image zoom on photo cards; mobile menu slide/fade; gentle ticker flow. Honor `prefers-reduced-motion` and never hide critical content if motion APIs are unavailable.
- **Typography:** Playfair Display for expressive editorial headlines; Manrope for interface, navigation, service lists, and body copy. Wide uppercase micro-labels provide structure; body text is relaxed and highly readable.
- **Brand essence:** A welcoming, neighborhood unisex salon offering thoughtful styling and grooming near Ring Road, Lalghutwa; personality: warm, polished, approachable.
- **Brand voice:** Direct, personal, and confident. Examples: “A little time for you. A look that feels like you.” / “Tell us what you have in mind — we’ll take it from there.”
- **Wordmark & logo:** Custom text lockup `MAX H✂IR ARTIST` paired with a fine-line scissor icon and “UNISEX SALON”. A photo-derived PNG is used for project branding metadata.
- **Signature brand color:** Salon gold `#D4AF37`.

## Assets and implementation
The three photos are extracted from the user-provided PRD PDF and compressed as progressive JPEGs in `images/`; their original aspect ratios are preserved: logo wall, salon interior, and storefront. The user-provided PDF is not modified. Root `index.html` provides metadata, page content, and HairSalon JSON-LD. Root `styles.css` and `script.js` provide presentation and progressive enhancements. `manus-routes.json` describes the one public route and is also maintained at `public/manus-routes.json` for the standard public-folder convention.
