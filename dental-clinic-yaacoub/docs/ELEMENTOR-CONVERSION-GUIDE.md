# WordPress + Elementor Conversion Guide
**Cabinet Dentaire — Dr. Yaacoub · Tamanrasset**
Prepared by KYORA DIGITAL · standalone preview → native Elementor build

> **Status:** this is a plan. Nothing has been installed, changed or published on any WordPress site. Every step below that touches a live site needs your approval first.

---

## 0. Ground rules (from the brief)

| Rule | How it's applied |
|---|---|
| Elementor **Containers** only (Flexbox / Grid), never Inner Sections | Every section = one outer container → inner containers |
| **No HTML widget** for the main structure | Only native widgets. The single exception: one tiny Custom CSS snippet (site-wide, see §9) for the arch shape, if Elementor Pro's Custom CSS isn't available |
| **No Atomic Editor / Atomic Elements** | Use the classic widget panel (V3 widgets) |
| Use **Novamira** as the reference for available elements | Before building, open Novamira and confirm each widget listed in §6 exists on the installed version. Substitute from the "Fallback" column if it doesn't |
| Contact form = **WPForms** | WPForms widget / shortcode block inside a native container |
| Header/footer | Elementor Pro Theme Builder **if Pro is installed**, otherwise **XPRO** Theme Builder (§7) |

---

## 1. Pre-flight checklist (do this before touching anything)

1. Full backup of the target WordPress site (files + database), or build on a **staging** copy.
2. Confirm installed plugins and versions: Elementor, Elementor Pro (yes/no), XPRO Elementor Addons, WPForms (Lite/Pro), a multilingual plugin (see §8), Novamira.
3. Elementor › Settings › Features: **Flexbox Container = Active**, Grid container available, and the Atomic Editor left **off**.
4. Theme: a lightweight theme (Hello Elementor recommended) so the Theme Builder controls header/footer.
5. **Get approval** before installing or activating any plugin.

---

## 2. Global design system (Site Settings)

Elementor › Site Settings:

**Global Colors**
| Name | Hex |
|---|---|
| Forest (primary) | `#163D32` |
| Forest Deep | `#0E2B23` |
| Sage | `#A7B9A5` |
| Sage Mist | `#EDF1EA` |
| Ivory (background) | `#F8F6F0` |
| White | `#FFFFFF` |
| Champagne Gold (accent) | `#C4AD80` |
| Gold Deep (accent text) | `#A58D5F` |
| Charcoal (text) | `#252B28` |
| Muted (secondary text) | `#5B6660` |

**Global Fonts** (Google Fonts, all served by Elementor)
| Role | French / English (LTR) | Arabic (RTL) |
|---|---|---|
| Display / H1–H3 | Fraunces 300 (italic for the gold `<em>` accent) | Alexandria 300/400 |
| Body | Manrope 400/500/600 | IBM Plex Sans Arabic 400/500 |
| Eyebrow labels | Manrope 600, 12px, uppercase, letter-spacing 0.22em | IBM Plex Sans Arabic 500, 14px, no letter-spacing |

Type scale (desktop / mobile): H1 88/46px · H2 52/32px · H3 36/26px · lead 20/18px · body 17/16px. Arabic sizes are about 10% smaller with line-height 1.35 for headings and 1.9 for body text.

**Layout:** content width 1240px, section padding 136px top and bottom (80px on mobile), widget gap 20px.
**Buttons (global):** pill radius 999px, height 54px, padding 14px 28px, Forest background, Ivory text, hover Charcoal. Secondary: transparent with a 1px border.

---

## 3. Signature elements → native Elementor

| Element | Native recipe |
|---|---|
| **Arch image frame** (the brand motif) | Image widget › Advanced › Border Radius `999px 999px 4px 4px` (top-left, top-right, bottom-right, bottom-left). Or a container with a background image and the same radius |
| Thin inner arch line | Container with a 1px border at 55% opacity Ivory and the same radius, positioned absolute over the image (Advanced › Position: Absolute) |
| Eyebrow with gold line | Icon List (one item, icon = a 40×1px "line" SVG) **or** a Heading with a Divider widget before it in a row container |
| Gold italic accent in headings | Heading widget: wrap the words in `<em>` in the title field. Global CSS (§9) colors `em` gold |
| Numbered service list (01–07) | Container (Flex column) → 7 × container links (Flex row): Heading "01" · Heading (name) + Text (short) · Icon (arrow in a circle). Hover: container border-bottom color changes to Forest |
| Hover image preview (home services) | Desktop only, sticky container with an Image widget (Motion Effects › Sticky). The live swap needs JS, so in Elementor use a **static** image or the Nested Tabs widget styled as a list (vertical tabs: each tab shows its image) |
| Marquee band | XPRO "Marquee / Text Ticker" if available, otherwise a Heading with Motion Effects. If neither exists, a static band with the services separated by gold dots |
| Rotating circular text | Image widget with an SVG of the ring (export it from `index.html`) + Custom CSS rotation, or leave it out |
| Info strip (address/phones/hours) | Grid container 4 columns → Icon Box widgets, 1px borders between |
| Floating WhatsApp button | Elementor Pro: a floating Button inside the Footer template (Advanced › Position: Fixed, bottom 20px, end 20px). XPRO: its floating button module, or a fixed-position Button in the XPRO footer |

---

## 4. Pages, menu and homepage

Create 5 pages (Template: **Elementor Full Width** or Canvas + Theme Builder header/footer):

| Page | Slug | SEO title (AR) | Source file |
|---|---|---|---|
| الرئيسية / Accueil / Home | `/` (front page) | عيادة طب الأسنان — الدكتورة يعقوب \| تمنراست | `index.html` |
| العيادة / Le cabinet / About | `/about` | عن العيادة — الدكتورة يعقوب | `about.html` |
| الخدمات / Soins / Services | `/services` | خدمات طب الأسنان | `services.html` |
| المعرض / Galerie / Gallery | `/gallery` | معرض العيادة | `gallery.html` |
| اتصل بنا / Contact | `/contact` | التواصل والمواعيد | `contact.html` |

- **Settings › Reading › Your homepage displays › A static page → Home.**
- **Appearance › Menus:** create the menu **"Main Menu — Dental"** with the 5 pages in this order. Assign it to the header (and to the mobile menu).
- Meta titles and descriptions for all 3 languages are in `src/content.mjs` (`meta.*` keys). Paste them into Yoast/Rank Math per language.
- Services anchors: give each service container the CSS ID `svc1` … `svc7` (Advanced › CSS ID) so footer links like `/services#svc4` work.

---

## 5. Section-by-section build map

Each `▸` = a container. Values are desktop; set mobile overrides in Responsive mode.

### Home
1. **Hero** ▸ Grid 2 cols (54/46), gap 80px
   - Left ▸ Flex column: Heading (eyebrow) · Heading H1 · Text (alternate-language line, 1px gold inline-start border) · Text (lead) · Flex row: Button "احجزي موعدك" (link `https://wa.me/213676603601`, new tab) + Button ghost "اكتشفي خدماتنا" → `/services`
   - Right ▸ relative container: Image (arch radius, ratio 4:5, box shadow) · Image (circle, absolute, bottom-start) · Button/Icon Box "WhatsApp +213 676 60 36 01" (absolute, white pill)
   - ▸ Grid 4 cols: Icon Box × 4 (address · mobile/WhatsApp · landline · hours placeholder)
2. **Intro** ▸ Grid 2 cols: Heading H2 | Text + Counter widget (`07`, label "مجالات رعاية") ▸ Grid 3 cols: 3 × (Heading roman numeral + Heading H3 + Text)
3. **Featured services** ▸ heading row (H2 + text + link) ▸ Grid 40/60: sticky Image | service list (§3)
4. **Marquee** (§3)
5. **Doctor preview** ▸ Grid 2 cols: Image placeholder (arch) | eyebrow · H2 "الدكتورة يعقوب" · role · Text · link to About
6. **Experience** ▸ centered heading ▸ Grid 4 cols: 4 × (Image, alternating arch/rect, cards 2 and 4 offset 56px) + number + H3 + Text
7. **Testimonials** ▸ heading ▸ dashed-border container with the placeholder text. **Keep it hidden** (Advanced › Responsive › hide on all devices) until real testimonials arrive with the patients' consent. Then use the Testimonial or Testimonial Carousel widget
8. **CTA band** ▸ Forest background, 2 decorative arch outlines (absolute containers with a border) ▸ Grid 2 cols: heading + text | 3 Buttons (WhatsApp gold · tel mobile · tel landline)


### Home — V2 layout (rounded glass hero, current version)
The home page now uses the rounded "glass" layout. Native recipe:
1. **Hero card** ▸ Grid container (3 cols: 76px / 1fr / 1fr, 3 rows), border radius 40px, background image (clinic) + Background Overlay (gradient Forest Deep 86% → 10%, angle 90° LTR / 270° RTL), min-height 760px.
   - Row 1, full width: **booking bar**, a container with a pill radius, white at 88%, CSS filter backdrop blur (Pro: Custom CSS `backdrop-filter: blur(18px)`). Inside: Icon Box "Location: Tamanrasset" · **WPForms** single-line form (Service dropdown + submit), or a Button "احجزي موعدك" → WhatsApp · Icon Box "Opening hours".
   - Col 1: **icon rail**, a vertical container with a pill radius, transparent white, 5 Icon widgets (home, services, gallery, contact, WhatsApp) with links.
   - Cols 2–3: eyebrow · H1 · alternate line · lead · 2 Buttons (ivory + glass outline).
   - Row 3: **care card** (ivory container, 28px radius: H3, Text, Counter "07", 3 small round Images, round arrow Button) and **clinic card** (translucent white 14% + blur: title, Icon List address/phones, 3 Icon widgets WhatsApp / call / map).
2. **Service cards**: Grid 4 cols, 8 cards (7 services + 1 green WhatsApp card). Each card = container (white, radius 28px, 1px border, hover translateY −6px via Motion Effects / hover transform): Icon (custom SVG tooth icons from `src/partials/footer.html`, upload as SVG icons) · number · H3 · Text · link.
3. **Why us**: one rounded white container, Grid 280px / 1fr: brand block (sage gradient) | H3 + Grid 4 cols of Icon Box.
4. **Inside the clinic**: Image Carousel widget (3 slides visible, arrows, radius 28px), or Media Carousel (Pro).
5. **Doctor card**: rounded container with a gradient, portrait placeholder | text + Buttons.
6. **Booking card**: Forest gradient container, radius 40px | **WPForms** (Name, Phone, Service dropdown, submit) styled as pill inputs. Its confirmation can redirect to WhatsApp, or simply notify the clinic by email.
Header V2: the header container gets a pill radius, white at 84% + blur, a shadow, and sits 14px from the top (sticky).

### About
Page hero (breadcrumb Text · eyebrow · H1 · lead | arch Image) → Clinic two-column → Doctor (Sage Mist background, portrait placeholder; **no invented bio**) → Philosophy (Forest background, 3 arch-shaped bordered containers) → Approach (4 steps grid) → Comfort & hygiene (two-column + Icon List with check icons) → 3-photo row + link to Gallery → CTA band.

### Services
Page hero + 7 anchor "chips" (Button widgets, small, outline) → 7 alternating rows (Grid 2 cols, image arch/rect alternating, big "0X" overlay Heading positioned absolute) each with: counter Text · H2 · Text · "يشمل" label + 3 pill Buttons or an inline Icon List · Button "استفسري عن هذا العلاج" (WhatsApp link with prefilled text, see §10) → Journey (Forest Deep, 4 steps, a gold line via a Divider) → **FAQ** with the Accordion widget (Nested Accordion if available), 6 items → CTA band.

### Gallery
Compact hero → **Gallery**: Elementor Pro *Gallery* widget (Masonry or Justified, Lightbox on, filter by galleries: Spaces / Treatment / Equipment). Without Pro: XPRO filterable gallery/portfolio, or the free *Basic Gallery* with lightbox (no filters). Hover: zoom 1.07 plus a caption overlay → note "صور توضيحية" → CTA.

### Contact
Compact hero → Grid 45/55:
- left: WhatsApp card (Forest container, top radius 28px: Icon · H3 · Text · big number Heading linked to wa.me · gold Button) + Icon List (mobile `tel:+213676603601`, landline `tel:+21344841199`, address, hours placeholder, Facebook placeholder link)
- right: white container → H3 + Text + **WPForms widget** (§6)

→ Map card: Grid 40/60 (address + "Open in Google Maps" Button | **Google Maps widget** with the clinic's confirmed address, or keep the placeholder until the pin is confirmed).

---

## 6. Widget inventory (check each against Novamira before building)

| Need | Native widget | Fallback |
|---|---|---|
| Layout | Container (Flexbox), Grid Container | — |
| Text | Heading, Text Editor | — |
| Images | Image | Container background image |
| Buttons / links | Button | Icon Box with link |
| Contact rows | Icon List, Icon Box | — |
| Counter "07" | Counter | Heading |
| Divider lines | Divider | Container border |
| FAQ | Accordion / Nested Accordion | Toggle |
| Gallery + lightbox | Gallery (Pro) | XPRO gallery · Basic Gallery |
| Map | Google Maps | Button linking to Google Maps |
| Form | **WPForms** | — (never a custom HTML form) |
| Menu | Nav Menu (Pro) / Mega Menu (Pro) | XPRO Nav Menu |
| Logo | Site Logo (Pro) / Image | XPRO Site Logo |
| Language switcher | widget from the multilingual plugin (§8) | Button group linking to the language URLs |

### WPForms form ("Contact — Cabinet Dentaire")
Fields: **Full name** (Name, simple format, required) · **Phone** (Phone, international, required) · **Email** (Email, optional) · **Message** (Paragraph, required) · Submit "إرسال". Notifications: send to the clinic's email (ask the clinic for it). Confirmation message: "شكراً، سنتواصل معكم قريباً" or the FR/EN equivalent. Create one form per language, or translate it via WPML's WPForms integration. Style it with WPForms › Settings › Modern Markup, then match colors in the Elementor WPForms widget style tab (ivory fields, bottom border, Forest button).

---

## 7. Header & footer

### A) If Elementor Pro is installed
1. **Templates › Theme Builder › Header** → name it "Header — Dental". Build: topbar container (Forest Deep: address · landline · Facebook) + main container (Site Logo | **Mega Menu** or Nav Menu | language switcher | Button "احجزي موعدك" → WhatsApp). Sticky: Motion Effects › Sticky top, with an "effects offset" that shrinks the padding on scroll. Display condition: **Entire Site**.
2. **Mega menu:** the "الخدمات" item opens a panel built from native widgets: a 3-column grid listing the 7 services (Icon List with links to `/services#svcX`), plus an Image card and a WhatsApp CTA. Mobile: dropdown "Full width", toggle icon matching the 2-line burger.
3. **Footer** → "Footer — Dental": 4-column grid (brand + description + Button · navigation · services · contact + social icons), note line, bottom bar with © and the **"Designed with care by KYORA DIGITAL"** link (make it a Button/Text link pointing to the editable URL). Condition: Entire Site.
4. **Popup** → "Appointment Popup — Dental": H3 + Text + WPForms (or WhatsApp Button). **Save it in the Library only. Do not set display conditions or triggers.**
5. All templates are visible in **Templates › Saved Templates / Theme Builder**.

### B) If Elementor Pro is not installed → XPRO
1. **XPRO Addons › Theme Builder › Add New › Header** → same structure with XPRO widgets (XPRO Site Logo, XPRO Nav Menu / Horizontal Menu, XPRO Button). Enable sticky in XPRO's header settings. Condition: Entire Site.
2. **Footer** → same structure. Condition: Entire Site.
3. Both are saved in the **XPRO Library** (Theme Builder list) for future editing.

---

## 8. Multilingual (AR default RTL · FR · EN)

Recommended: **WPML** (+ String Translation) or **Polylang** (+ "Polylang for Elementor" / Connect Polylang for Elementor).
- Default language **Arabic**, URL format `/` for AR, `/fr/` and `/en/`.
- Set each language's locale (`ar`, `fr_FR`, `en_US`). WordPress then switches `dir="rtl"` automatically for Arabic, and Elementor mirrors Flexbox/Grid containers. Check any absolute-positioned elements (hero badge, round image, arch outlines): use **logical** offsets or set per-language overrides.
- Duplicate each page per language and translate it with the strings in `src/content.mjs` (all 3 languages are in one place: `[Arabic, Français, English]`).
- Duplicate header/footer templates per language (Polylang), or translate the template strings (WPML).
- Language switcher: the plugin's widget in the header, styled as a pill group (AR / FR / EN).
- Typography per language: add Custom CSS (§9) or a per-language Site Settings override so Arabic uses Alexandria / IBM Plex Sans Arabic.
- The doctor's name: **الدكتورة يعقوب** (AR) · **Dr Yaacoub** (FR) · **Dr. Yaacoub** (EN). Never re-transliterate it.

---

## 9. Minimal global CSS (Site Settings › Custom CSS, Pro, or Appearance › Customize › Additional CSS)

```css
/* gold italic accent inside headings */
.elementor-heading-title em { font-style: italic; color: #A58D5F; }
html[dir="rtl"] .elementor-heading-title em { font-style: normal; font-weight: 400; }
/* Arabic typography */
html[lang^="ar"] body, html[lang^="ar"] .elementor-widget-text-editor { font-family: 'IBM Plex Sans Arabic', sans-serif; }
html[lang^="ar"] .elementor-heading-title { font-family: 'Alexandria', sans-serif; letter-spacing: 0; line-height: 1.35; }
/* reusable arch shape: add class "arch" in Advanced › CSS Classes */
.arch, .arch img { border-radius: 999px 999px 4px 4px; overflow: hidden; }
@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
```

---

## 10. Links that must work

| Link | Value |
|---|---|
| WhatsApp (primary) | `https://wa.me/213676603601` |
| WhatsApp prefilled (AR) | `https://wa.me/213676603601?text=السلام%20عليكم،%20أود%20حجز%20موعد%20في%20عيادة%20الدكتورة%20يعقوب.` |
| Mobile | `tel:+213676603601` (displayed +213 676 60 36 01) |
| Landline | `tel:+21344841199` (displayed 044 84 11 99) |
| Facebook | **placeholder:** replace with the clinic's real page URL |
| Google Maps | placeholder search link. Replace with the confirmed pin/embed |
| KYORA DIGITAL credit | **placeholder:** replace with KYORA's real URL |

---

## 11. Replace before going live

- [ ] Real clinic photos (all Unsplash images are temporary placeholders, see `site.config.json › images`)
- [ ] Doctor's portrait (with her consent)
- [ ] Facebook page URL · KYORA DIGITAL URL
- [ ] Google Maps pin / embed after confirming the exact location
- [ ] Opening hours (currently "please contact us")
- [ ] Doctor's verified background/qualifications (only if she provides them)
- [ ] Real testimonials, with consent (section hidden until then)
- [ ] Clinic email for WPForms notifications
- [ ] Remove `noindex` and set up SEO plugin titles, descriptions and hreflang

## 12. QA after the Elementor build
Same checklist as the standalone preview: 5 pages × 3 languages × desktop/tablet/mobile, RTL mirroring, every tel/WhatsApp link tapped on a real phone, WPForms test submission received, menu links, 404 check, PageSpeed (images converted to WebP and lazy-loaded), and no console errors.
