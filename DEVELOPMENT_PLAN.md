# Development & Maintenance Plan

## Current Codebase Structure

```
src/
├── app/                      # Next.js App Router (pages)
│   └── [lang]/               # Language-based routing (en/ar)
│       ├── page.tsx          # Homepage
│       ├── layout.tsx        # Shared layout (header/footer)
│       ├── offers/page.tsx   # Offers listing
│       ├── partners/
│       │   ├── page.tsx      # Partners listing
│       │   └── [slug]/page.tsx # Dynamic partner detail
│       ├── privacy/page.tsx  # Privacy policy
│       └── terms/page.tsx    # Terms & conditions
│
├── components/               # Reusable UI components (40+ components)
│   ├── Header/               # Site header with nav
│   ├── Footer/               # Site footer
│   ├── HeroSection/          # Homepage hero slider
│   ├── CalculatorModal/      # Points calculator
│   ├── OfferDetailModal/     # Offer details popup
│   ├── InteractiveMap/       # Google Maps component
│   └── ...                   # Other components
│
├── data/                     # Static data sources (BUILD TIME)
│   ├── index.ts              # Data exports
│   ├── offersCards.ts        # Offers data
│   ├── partnersCards.ts      # Partners data
│   ├── banners.ts            # Banner content
│   ├── calculator.ts         # Calculator config
│   └── ...                   # Other data files
│
├── dictionaries/             # Translations
│   ├── en.json               # English strings
│   └── ar.json               # Arabic strings
│
├── hooks/                    # React hooks for runtime data
│   ├── useConfig.ts          # Config context hook
│   ├── useOffers.ts          # Offers from JSON
│   ├── usePartners.ts        # Partners from JSON
│   └── ...                   # Other data hooks
│
├── contexts/                 # React contexts
│   └── ConfigContext.tsx     # Runtime config provider
│
├── types/                    # TypeScript definitions
│   ├── card.types.ts
│   └── config.types.ts
│
└── lib/                      # Utilities
    ├── consts.ts             # Constants & static params
    └── config-loader.ts      # JSON config fetcher

scripts/
├── generate-config.js       # Converts TS data → JSON
├── create-distribution.js   # Creates /dist package
└── templates/               # Documentation templates
    ├── README.md
    ├── CLIENT_GUIDE.md
    └── DISTRIBUTION_SUMMARY.md
```

---

## Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        BUILD TIME                                │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  src/data/*.ts  ──→  generate-config.js  ──→  public/data/*.json │
│  (TypeScript)        (conversion)             (runtime JSON)     │
│                                                                  │
│  src/dictionaries/   ──→  copied to  ──→  public/data/[lang]/   │
│  en.json, ar.json        translations.json                       │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                       RUNTIME (Client)                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  useOffers()  ───→  fetch('/data/en/offers.json')  ──→  State   │
│  usePartners() ──→  fetch('/data/en/partners.json') ─→  State   │
│  useConfig()  ───→  fetch('/data/config.json')  ─────→  Context │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Adding New Pages

### Simple Static Page (e.g., Contact, About)

1. **Create route file:**

```tsx
// src/app/[lang]/contact/page.tsx
import { getDictionary } from '@/dictionaries';
import { LanguageType } from '@/types/languages.type';
import { generateStaticLanguageParams } from '@/lib/consts';

export async function generateStaticParams() {
  return generateStaticLanguageParams; // [{lang: 'en'}, {lang: 'ar'}]
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: LanguageType }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <div>
      <h1>{dict.contactTitle}</h1>
      {/* Page content */}
    </div>
  );
}
```

2. **Add translations:**

```json
// src/dictionaries/en.json
{
  "contactTitle": "Contact Us",
  "contactDescription": "Get in touch with our team"
}

// src/dictionaries/ar.json
{
  "contactTitle": "اتصل بنا",
  "contactDescription": "تواصل مع فريقنا"
}
```

3. **Rebuild:** `npm run build:dist`

### Dynamic Page with Data (e.g., Offer Details)

1. **Create data source:**

```ts
// src/data/newFeature.ts
export const getNewFeatureData = (dict: Dictionary) => [
  { id: 'item-1', title: dict.feature1Title, ... },
];
```

2. **Export from index:**

```ts
// src/data/index.ts
export { getNewFeatureData } from './newFeature';
```

3. **Create hook for runtime:**

```ts
// src/hooks/useNewFeature.ts
export function useNewFeature() {
  const { config, lang } = useConfigContext();
  // Fetch from /data/[lang]/new-feature.json
}
```

4. **Update generate-config.js** to output the JSON

5. **Create page using the hook**

---

## Adding New Partners/Offers (Client Workflow)

### For Clients (No Rebuild Needed)

Edit `/data/en/partners.json`:

```json
{
  "items": [
    {
      "id": "partner-new",
      "slug": "new-partner",
      "partner": "New Partner Name",
      "logo": "partners/new-partner-logo.png",
      ...
    }
  ]
}
```

### For Developers (New Partner Detail Page)

Partners use dynamic routing `[slug]`, so new partners with `slug` field automatically get pages.

---

## Build & Distribution Workflow

```
Development                    Build                         Distribution
    │                            │                                │
    ▼                            ▼                                ▼
┌─────────┐    npm run       ┌─────────┐   create-dist.js    ┌─────────┐
│  src/   │ ──────────────→  │  out/   │ ─────────────────→  │  dist/  │
│  code   │    build:dist    │ static  │                     │ deploy  │
└─────────┘                  │  HTML   │                     │ ready   │
                             └─────────┘                     └─────────┘
```

### Commands

| Command                               | Purpose                  |
| ------------------------------------- | ------------------------ |
| `npm run dev`                         | Local development server |
| `npm run build`                       | Standard Next.js build   |
| `STATIC_EXPORT=true npm run build`    | Static HTML export       |
| `npm run generate:config`             | Convert TS data → JSON   |
| `npm run build:dist`                  | Full distribution build  |
| `node scripts/create-distribution.js` | Create /dist folder      |

---

## Maintenance Scenarios

### 1. Update UI/Styling

- Edit component in `src/components/`
- Rebuild: `npm run build:dist`
- Redeploy `/dist`

### 2. Add New Section to Homepage

- Create component in `src/components/NewSection/`
- Add to `src/app/[lang]/page.tsx`
- Add translations to dictionaries
- Rebuild and redeploy

### 3. Change Calculator Logic

- Edit `src/data/calculator.ts`
- Update `src/components/CalculatorModal/`
- Run `npm run generate:config`
- Rebuild and redeploy

### 4. Client Wants New Partner

**If just content update:**

- Client edits `/data/en/partners.json`
- Client adds logo to `/partners/`
- No rebuild needed

**If new partner detail page layout:**

- Developer updates `src/app/[lang]/partners/[slug]/page.tsx`
- Rebuild and send new distribution

### 5. Add New Language (e.g., Hindi)

1. Create `src/dictionaries/hi.json`
2. Update `src/lib/consts.ts`:
   ```ts
   export const generateStaticLanguageParams = [
     { lang: 'en' },
     { lang: 'ar' },
     { lang: 'hi' },
   ];
   ```
3. Add Hindi data files
4. Rebuild

---

## Key Files Reference

| File                             | Purpose               | When to Edit                 |
| -------------------------------- | --------------------- | ---------------------------- |
| `src/app/[lang]/page.tsx`        | Homepage sections     | Add/remove homepage sections |
| `src/app/[lang]/layout.tsx`      | Header/Footer wrapper | Change global layout         |
| `src/dictionaries/*.json`        | All UI text           | Any text change              |
| `src/data/*.ts`                  | Build-time data       | Add new data sources         |
| `scripts/generate-config.js`     | Data → JSON converter | Add new data exports         |
| `scripts/create-distribution.js` | Distribution builder  | Change dist structure        |
| `next.config.ts`                 | Next.js config        | Build settings               |

---

## Distribution Update Cycle

```
1. Developer makes changes
         │
         ▼
2. npm run build:dist
         │
         ▼
3. Test locally (npx serve dist)
         │
         ▼
4. ZIP /dist folder
         │
         ▼
5. Send to client
         │
         ▼
6. Client extracts to web server
```

---

## What Requires Rebuild vs Runtime Edit

| Change Type                 | Rebuild Required? |
| --------------------------- | ----------------- |
| Add new page                | Yes               |
| Change page layout          | Yes               |
| Update component styling    | Yes               |
| Fix JavaScript bug          | Yes               |
| Add/edit offers or partners | No (edit JSON)    |
| Change banner text          | No (edit JSON)    |
| Replace images              | No (replace file) |
| Update FAQ content          | No (edit JSON)    |
| Add new partner to list     | No (edit JSON)    |
| Change calculator rates     | No (edit JSON)    |
