# Cabinet Dentaire — Dr. Yaacoub · Tamanrasset
Premium 5-page website proposal by **KYORA DIGITAL** (standalone preview, AR / FR / EN).

## Open it
Open `index.html` in a browser, or serve the folder:
```bash
python3 -m http.server 8000   # → http://localhost:8000
```
Language: the switcher in the header, or `?lang=fr` / `?lang=en`. Arabic (RTL) is the default.

## Pages
| File | Page |
|---|---|
| `index.html` | Home: hero, trust, services index, doctor, experience, testimonials (placeholder), CTA |
| `about.html` | About the clinic: clinic, doctor, philosophy, approach, hygiene, photos |
| `services.html` | 7 services, patient journey, FAQ |
| `gallery.html` | Filterable gallery with a lightbox (keyboard, swipe) |
| `contact.html` | WhatsApp-first contact, phones, address, form → WhatsApp, map placeholder |

## Editing
The five root `.html` files are **generated**. Edit the sources, then rebuild:
```bash
node build.mjs        # Node 18+, no dependencies
```
- **All text, in all 3 languages** → `src/content.mjs` (`key: [Arabic, Français, English]`)
- **Phones, WhatsApp, Facebook URL, KYORA credit URL, map embed, images** → `site.config.json`
- Layout → `src/pages/*.html`, `src/partials/*.html` · Design → `assets/css/style.css` · Behaviour → `assets/js/main.js`

## Placeholders (by design: nothing was invented)
Clinic photos (temporary Unsplash images) · doctor portrait · Facebook URL · KYORA URL · Google Maps embed · opening hours · testimonials · doctor's biography. The full list is in `docs/ELEMENTOR-CONVERSION-GUIDE.md §11`.

The contact form has no backend. It composes a WhatsApp message (no fake booking system). In WordPress it is replaced by WPForms.
`<meta name="robots" content="noindex">` is set because this is a proposal preview. Remove it at launch.

## WordPress
See **`docs/ELEMENTOR-CONVERSION-GUIDE.md`** (native Elementor Containers, Pro Theme Builder or XPRO, WPForms, multilingual setup).
