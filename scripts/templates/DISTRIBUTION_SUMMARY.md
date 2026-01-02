# ADCB TouchPoints Distribution Summary

## Pages Included

### Root Level

| File         | Description                |
| ------------ | -------------------------- |
| `index.html` | Default homepage (English) |
| `en.html`    | English homepage           |
| `ar.html`    | Arabic homepage            |
| `404.html`   | Error page                 |

### English Pages (`/en/`)

| Page                      | Description                        |
| ------------------------- | ---------------------------------- |
| `en/index.html`           | Homepage (directory index)         |
| `en/offers.html`          | All offers listing with filters    |
| `en/partners.html`        | All partners listing with filters  |
| `en/privacy.html`         | Privacy policy                     |
| `en/terms.html`           | Terms and conditions               |
| `en/partners/[slug].html` | 11 individual partner detail pages |

### Arabic Pages (`/ar/`)

Same structure as English, fully translated to Arabic with RTL layout support.

---

## Homepage Sections

| Section                     | Description                    | Interactive Behavior                    |
| --------------------------- | ------------------------------ | --------------------------------------- |
| **Hero Slider**             | Full-width banner carousel     | Auto-advances, swipe/drag navigation    |
| **Journey Cards**           | 3 feature cards                | Hover effects                           |
| **Award Winning**           | Static promotional section     | None                                    |
| **TouchPoints MAX Banners** | Expandable promotional banners | Click to expand/collapse with animation |
| **How to Pay**              | Step-by-step instruction cards | Horizontal scroll/swipe carousel        |
| **How to Earn**             | Step-by-step instruction cards | Horizontal scroll/swipe carousel        |
| **Partners Preview**        | Partner logo carousel          | Horizontal scroll, "View All" link      |
| **Bonus Cards**             | Credit card offers carousel    | Horizontal scroll/swipe                 |
| **Calculator Section**      | TouchPoints calculator promo   | Opens Calculator Modal on click         |
| **FAQ Accordion**           | Frequently asked questions     | Click to expand/collapse answers        |
| **Map Section**             | Interactive Google Map         | Markers, clustering, info windows       |
| **Footer**                  | Links, social, app downloads   | Navigation links                        |

---

## Modals (Pop-ups)

### 1. Download App Modal

- **Trigger**: Header "Download App" button, hero CTA
- **Content**: QR code for app download, phone mockup with app screenshot
- **Interactive**: Close button, backdrop click to dismiss

### 2. Calculator Modal

- **Trigger**: Calculator section button
- **Content**: 4-step wizard to calculate TouchPoints
- **Steps**:
  1. Select product type (CASA, Cards, Loans, Electronic Channels)
  2. Select card type (Debit/Credit) - only for Cards
  3. Select specific card from dropdown
  4. Amount slider (1K - 100K AED)
  5. Results display with calculated TouchPoints
- **Interactive**: Back/Next navigation, amount slider, dropdown selection

### 3. Offer Detail Modal

- **Trigger**: Clicking any offer card on Offers page
- **Content**: Full offer details with partner info
- **Sections**:
  - Header with partner logo and offer image
  - Card offers banner (auto-rotating slides)
  - Offer details accordion
  - Address details accordion (nested by city)
  - Terms & conditions accordion
  - Like/Dislike feedback with form
- **Interactive**: Accordion expand/collapse, favorite button, feedback submission

### 4. Accessibility Modal

- **Trigger**: Accessibility icon in header
- **Content**: Accessibility controls
- **Features**:
  - Letter spacing toggle
  - Line height toggle
  - Text size options (Default, Big, More Big)
  - Color mode (Default, Black & White)
  - Text-to-voice player with controls (Play/Pause/Stop/Rewind/Forward)
- **Interactive**: All controls functional, floating player bar when active

---

## Interactive Components

### Filter Bar (Offers & Partners Pages)

- **Category dropdown**: Filter by Travel, Shopping, Dining, etc.
- **Location dropdown**: Filter by Dubai, Abu Dhabi, etc.
- **Sort dropdown**: Featured, Points High-Low, Points Low-High
- **View toggle**: Grid view / Map view (partners page only)

### Search Bar

- **Location**: Offers and Partners pages
- **Behavior**: Real-time filtering as you type

### Interactive Map

- **Technology**: Google Maps JavaScript API
- **Features**:
  - Custom markers for each partner/offer location
  - Marker clustering when zoomed out
  - Click marker to show info window
  - Info window with partner details
  - Zoom controls
- **Requirement**: Google Maps API key (see CLIENT_GUIDE.md)

### Sliders/Carousels

- **Hero Section**: Auto-advancing with dots indicator
- **How to Pay/Earn**: Touch/swipe enabled
- **Partners Preview**: Horizontal scroll
- **Bonus Cards**: Horizontal scroll with dots

### Accordions

- **FAQ Section**: Single-open accordion (one at a time)
- **Offer Modal**: Multi-open accordion (multiple can be open)

---

## Language Support

| Feature             | Behavior                             |
| ------------------- | ------------------------------------ |
| **Language Toggle** | Header EN/AR switch                  |
| **RTL Support**     | Arabic pages fully mirrored          |
| **URL Structure**   | `/en/...` and `/ar/...`              |
| **Content**         | All text from JSON translation files |

---

## Static vs Dynamic Content

### Static (Cannot Change Without Rebuild)

- Page layouts and structure
- JavaScript functionality
- CSS styling
- Component behavior
- Number of pages/routes

### Editable by Client (JSON Files in `/data/`)

| File                 | Controls                         |
| -------------------- | -------------------------------- |
| `translations.json`  | All UI labels, buttons, headings |
| `offers.json`        | Offer cards (add/remove/edit)    |
| `partners.json`      | Partner cards and details        |
| `banners.json`       | Hero and promotional banners     |
| `faq.json`           | FAQ questions and answers        |
| `how-to-pay.json`    | Payment instruction cards        |
| `how-to-earn.json`   | Earning instruction cards        |
| `bonus-cards.json`   | Bonus card offers                |
| `journey-cards.json` | Journey section cards            |
| `map-locations.json` | Map marker data                  |
| `calculator.json`    | Calculator products and rates    |

### Images (Replaceable)

| Folder          | Content                          |
| --------------- | -------------------------------- |
| `/banners/`     | Hero and promotional backgrounds |
| `/partners/`    | Partner logos                    |
| `/offers/`      | Offer images                     |
| `/icons/`       | UI icons                         |
| `/bonus-cards/` | Credit card images               |
| `/howtopay/`    | Payment instruction images       |
| `/howtoearn/`   | Earning instruction images       |
| `/download/`    | App QR code and phone mockups    |

---

## Technical Notes

- **React Hydration**: JavaScript enables interactivity after page load
- **Image Optimization**: Disabled for static hosting compatibility
- **Relative Paths**: All assets use relative paths for flexible hosting
- **Responsive**: Full mobile, tablet, and desktop support
- **Browser Support**: Modern browsers (Chrome, Safari, Firefox, Edge)
