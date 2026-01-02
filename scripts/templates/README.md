# ADCB TouchPoints - Static Distribution

This is the production-ready static distribution of the ADCB TouchPoints website. Built from a Next.js application, this distribution is fully static and can be hosted on any web server without Node.js or server-side processing.

---

## Table of Contents

1. [What's in This Distribution](#whats-in-this-distribution)
2. [Quick Start](#quick-start)
3. [Hosting Guide](#hosting-guide)
4. [Editing Content](#editing-content)
5. [Google Maps Configuration](#google-maps-configuration)
6. [Image Management](#image-management)
7. [Troubleshooting](#troubleshooting)

---

## What's in This Distribution

### Overview

| Component       | Purpose                           | Editable? |
| --------------- | --------------------------------- | --------- |
| HTML files      | Pre-rendered pages                | No        |
| `_next/` folder | Application code (JS, CSS, fonts) | No        |
| `data/` folder  | Content configuration (JSON)      | **Yes**   |
| Image folders   | Visual assets                     | **Yes**   |

### Complete Directory Structure

```
dist/
├── index.html                    # Default entry (redirects to English)
├── en.html                       # English homepage
├── ar.html                       # Arabic homepage
│
├── en/                           # English pages
│   ├── index.html                # /en/ directory index
│   ├── offers.html               # Offers listing page
│   ├── partners.html             # Partners listing page
│   ├── terms.html                # Terms & conditions
│   ├── privacy.html              # Privacy policy
│   └── partners/                 # Partner detail pages
│       ├── mall-of-the-emirates.html
│       ├── emirates-skywards.html
│       └── [other-partners].html
│
├── ar/                           # Arabic pages (mirrors English structure)
│   ├── index.html
│   ├── offers.html
│   ├── partners.html
│   ├── terms.html
│   ├── privacy.html
│   └── partners/
│       └── [partner-pages].html
│
├── _next/                        # DO NOT MODIFY - Application assets
│   └── static/
│       ├── chunks/               # JavaScript bundles
│       ├── css/                  # Compiled stylesheets
│       └── media/                # Web fonts (WOFF2)
│
├── data/                         # EDITABLE - Content configuration
│   ├── config.json               # Master site configuration
│   ├── en/                       # English content
│   │   ├── translations.json     # UI text and labels
│   │   ├── banners.json          # Homepage banner carousel
│   │   ├── offers.json           # Offers cards data
│   │   ├── partners.json         # Partners cards data
│   │   ├── journey-cards.json    # Journey section cards
│   │   ├── how-to-pay.json       # How to pay steps
│   │   ├── how-to-earn.json      # How to earn steps
│   │   ├── bonus-cards.json      # Bonus cards section
│   │   ├── faq.json              # FAQ items
│   │   ├── calculator.json       # Calculator configuration
│   │   └── map-data.json         # Map locations data
│   └── ar/                       # Arabic content (same structure)
│       └── [same files as en/]
│
├── banners/                      # Banner background images
├── partners/                     # Partner logos
├── offers/                       # Offer card images
├── icons/                        # UI icons
├── howtopay/                     # How to pay illustrations
├── howtoearn/                    # How to earn illustrations
├── bonus-cards/                  # Bonus card images
├── calculator/                   # Calculator assets
├── download/                     # App download QR codes
├── map-locations/                # Map marker images
├── svg/                          # SVG logos and graphics
│
├── manifest.json                 # Build manifest (auto-generated)
└── README.md                     # This file
```

### File Types Explained

| Extension         | Type            | Notes                                |
| ----------------- | --------------- | ------------------------------------ |
| `.html`           | Web pages       | Pre-rendered, do not edit            |
| `.js`             | JavaScript      | Compiled React app, do not edit      |
| `.css`            | Stylesheets     | Compiled styles, do not edit         |
| `.json`           | Data files      | **Editable** - content configuration |
| `.png/.jpg/.webp` | Images          | **Editable** - replace as needed     |
| `.svg`            | Vector graphics | **Editable** - replace as needed     |
| `.woff2`          | Web fonts       | Required for typography              |

---

## Quick Start

1. **Upload** all files to your web server
2. **Configure** your server for clean URLs (see Hosting Guide below)
3. **Test** by visiting your domain
4. **Customize** content by editing JSON files in `/data/`

---

## Hosting Guide

### Requirements

This distribution requires a web server that supports **clean URLs** - the ability to serve `.html` files without the extension in the URL.

| URL Requested           | File Served                  |
| ----------------------- | ---------------------------- |
| `/en`                   | `/en.html`                   |
| `/en/offers`            | `/en/offers.html`            |
| `/en/partners/emirates` | `/en/partners/emirates.html` |

### Option 1: Local Testing with Node.js

If you have Node.js installed, use `serve` for quick local testing:

```bash
# Navigate to the dist folder
cd dist

# Start local server
npx serve -l 8080

# Or install globally first
npm install -g serve
serve -l 8080
```

Open http://localhost:8080 in your browser.

### Option 2: Apache Web Server

Create a `.htaccess` file in the root of your distribution:

```apache
# Enable rewrite engine
RewriteEngine On

# Serve .html files without extension
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME}.html -f
RewriteRule ^(.+)$ $1.html [L]

# Set correct MIME types
AddType application/javascript .js
AddType text/css .css
AddType font/woff2 .woff2
AddType application/json .json

# Enable gzip compression (optional but recommended)
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/css application/javascript application/json
</IfModule>

# Cache static assets (optional but recommended)
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/html "access plus 1 hour"
    ExpiresByType text/css "access plus 1 month"
    ExpiresByType application/javascript "access plus 1 month"
    ExpiresByType image/png "access plus 1 month"
    ExpiresByType image/jpeg "access plus 1 month"
    ExpiresByType image/webp "access plus 1 month"
    ExpiresByType font/woff2 "access plus 1 year"
</IfModule>
```

**Upload steps:**

1. Upload all files from `dist/` to your web root (e.g., `public_html/`)
2. Create/upload the `.htaccess` file
3. Ensure Apache has `mod_rewrite` enabled

### Option 3: Nginx Web Server

Add this to your Nginx server configuration:

```nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /var/www/html;  # Path to your dist files
    index index.html;

    # Clean URLs - serve .html without extension
    location / {
        try_files $uri $uri.html $uri/ =404;
    }

    # Cache static assets
    location /_next/static/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    location ~* \.(png|jpg|jpeg|webp|svg|ico)$ {
        expires 1M;
        add_header Cache-Control "public";
    }

    # Gzip compression
    gzip on;
    gzip_types text/html text/css application/javascript application/json;
}
```

**Setup steps:**

1. Upload files to `/var/www/html/` (or your web root)
2. Update the Nginx config (`/etc/nginx/sites-available/default`)
3. Test config: `nginx -t`
4. Reload: `systemctl reload nginx`

### Option 4: AWS S3 + CloudFront

**Step 1: Create S3 Bucket**

1. Go to AWS S3 Console
2. Create bucket with your domain name (e.g., `touchpoints.yourdomain.com`)
3. Disable "Block all public access"
4. Enable "Static website hosting" in bucket properties
5. Set index document: `index.html`
6. Set error document: `404.html`

**Step 2: Upload Files**

```bash
# Using AWS CLI
aws s3 sync dist/ s3://your-bucket-name --delete
```

**Step 3: Configure Bucket Policy**

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::your-bucket-name/*"
    }
  ]
}
```

**Step 4: Create CloudFront Distribution**

1. Create new CloudFront distribution
2. Origin: Your S3 bucket website endpoint
3. Set "Default Root Object": `index.html`
4. Create custom error response:
   - Error code: 403 → Response: `/index.html`, Code: 200
   - Error code: 404 → Response: `/404.html`, Code: 404

**Step 5: Configure Clean URLs with Lambda@Edge**

Create a Lambda function to handle clean URLs:

```javascript
exports.handler = async event => {
  const request = event.Records[0].cf.request;
  const uri = request.uri;

  // If URI has no extension and isn't a directory
  if (!uri.includes('.') && !uri.endsWith('/')) {
    request.uri = uri + '.html';
  }

  return request;
};
```

Attach to CloudFront as "Origin Request" trigger.

### Option 5: Netlify

Netlify handles clean URLs automatically.

**Option A: Drag and Drop**

1. Go to [app.netlify.com](https://app.netlify.com)
2. Drag the `dist/` folder onto the deploy area
3. Done! Your site is live.

**Option B: Git Integration**

1. Push your code to GitHub/GitLab
2. Connect repository to Netlify
3. Set build command: `npm run build:dist`
4. Set publish directory: `dist`

**Optional: Create `netlify.toml` for clean URLs (usually not needed):**

```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Option 6: Vercel

Vercel handles clean URLs automatically.

**Option A: CLI Deploy**

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd dist
vercel
```

**Option B: Git Integration**

1. Push to GitHub
2. Import project in Vercel dashboard
3. Set output directory: `dist`

### Option 7: GitHub Pages

**Step 1: Create Repository**

1. Create new GitHub repository
2. Push dist contents to `main` branch

**Step 2: Enable GitHub Pages**

1. Go to repository Settings → Pages
2. Source: Deploy from branch
3. Branch: `main` / `root`

**Step 3: Add `.nojekyll` file**
Create empty `.nojekyll` file in root to prevent Jekyll processing.

**Note:** GitHub Pages doesn't support clean URLs natively. Users will need to use `.html` extensions or you'll need to use a custom domain with a proxy.

### Option 8: Firebase Hosting

**Step 1: Install Firebase CLI**

```bash
npm install -g firebase-tools
firebase login
```

**Step 2: Initialize Project**

```bash
firebase init hosting
# Select your project
# Set public directory: dist
# Configure as single-page app: No
# Set up automatic builds: No
```

**Step 3: Configure `firebase.json`**

```json
{
  "hosting": {
    "public": "dist",
    "cleanUrls": true,
    "trailingSlash": false,
    "ignore": ["firebase.json", "**/.*"],
    "headers": [
      {
        "source": "/_next/static/**",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "public, max-age=31536000, immutable"
          }
        ]
      }
    ]
  }
}
```

**Step 4: Deploy**

```bash
firebase deploy
```

### Option 9: Cloudflare Pages

1. Push dist to GitHub
2. Go to Cloudflare Dashboard → Pages
3. Create project → Connect to Git
4. Framework preset: None
5. Build command: (leave empty)
6. Build output directory: `/`

Cloudflare Pages handles clean URLs automatically.

### Option 10: Traditional cPanel Hosting

1. Log into cPanel
2. Open File Manager
3. Navigate to `public_html`
4. Upload all files from `dist/`
5. Create `.htaccess` file (see Apache section above)

---

## Editing Content

### JSON File Locations

| Content  | English                      | Arabic                       |
| -------- | ---------------------------- | ---------------------------- |
| UI Text  | `/data/en/translations.json` | `/data/ar/translations.json` |
| Banners  | `/data/en/banners.json`      | `/data/ar/banners.json`      |
| Offers   | `/data/en/offers.json`       | `/data/ar/offers.json`       |
| Partners | `/data/en/partners.json`     | `/data/ar/partners.json`     |
| FAQ      | `/data/en/faq.json`          | `/data/ar/faq.json`          |

### Example: Adding a New Offer

1. **Edit** `/data/en/offers.json`:

```json
{
  "items": [
    {
      "id": "offer-new",
      "badge": "New",
      "logo": "partners/new-partner-logo.png",
      "image": "offers/new-offer-image.jpg",
      "partner": "New Partner Name",
      "description": "Get 5,000 bonus TouchPoints when you...",
      "category": "Shopping",
      "location": "Dubai",
      "type": "touchpoints",
      "points": 5000
    }
  ]
}
```

2. **Add images** to `/partners/` and `/offers/` folders

3. **Edit** `/data/ar/offers.json` with Arabic translations

4. **Refresh** your browser (Ctrl+Shift+R to clear cache)

### Example: Updating Translations

Edit `/data/en/translations.json`:

```json
{
  "headerCTA": "Download App",
  "linkHome": "Home",
  "linkOffers": "Offers",
  "linkPartners": "Partners",
  "heroTitle": "Welcome to TouchPoints",
  "heroSubtitle": "Your rewards program"
}
```

### Field Reference

**Offer/Partner Types:**

- `touchpoints` - Standard TouchPoints program
- `touchpoints-max` - TouchPoints MAX exclusive
- `all` - Available for both programs

**Categories:**

- Travel, Shopping, Dining, Entertainment, Electronics, Lifestyle

**Locations:**

- Dubai, Abu Dhabi, Sharjah, Ajman, Fujairah, Ras Al Khaimah, Umm Al Quwain

---

## Google Maps Configuration

The website includes an interactive map feature that requires a Google Maps API key to function. Without a valid API key, the map section will display a loading error.

### Step 1: Get a Google Maps API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Navigate to **APIs & Services** → **Library**
4. Enable the following APIs:
   - **Maps JavaScript API**
   - **Places API** (optional, for search functionality)
5. Go to **APIs & Services** → **Credentials**
6. Click **Create Credentials** → **API Key**
7. Copy your new API key

### Step 2: Restrict Your API Key (Recommended)

For security, restrict your API key:

1. In the Credentials page, click on your API key
2. Under **Application restrictions**, select **HTTP referrers**
3. Add your website domains:
   ```
   https://yourdomain.com/*
   https://www.yourdomain.com/*
   ```
4. Under **API restrictions**, select **Restrict key**
5. Select only the APIs you enabled (Maps JavaScript API, Places API)
6. Click **Save**

### Step 3: Configure the API Key

**Option A: Environment Variable (Build Time)**

If you have access to the source code and can rebuild:

1. Create or edit `.env.local` file in the project root:

   ```
   NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_api_key_here
   ```

2. Rebuild the distribution:
   ```bash
   npm run build:dist
   ```

**Option B: Request a Pre-built Distribution**

If you don't have access to rebuild, contact the development team with your API key to receive a distribution built with your key.

### Step 4: Verify the Map Works

1. Deploy the distribution to your server
2. Visit any page with a map (e.g., Partners page)
3. The map should load and display markers for partner locations

### Troubleshooting Google Maps

**Map shows "For development purposes only" watermark:**

- Your API key may not have billing enabled
- Go to Google Cloud Console → Billing and enable a billing account

**Map shows "This page can't load Google Maps correctly":**

- Check browser console for specific error messages
- Verify the API key is correct
- Ensure Maps JavaScript API is enabled

**Map shows gray box with error:**

- API key may be invalid or restricted incorrectly
- Check that your domain is in the allowed referrers list

**Markers not showing:**

- Check that partner/offer data includes valid coordinates
- Verify the `coordinates` field in JSON has `lat` and `lng` values

### Map Data Format

Partner and offer locations can include coordinates for precise map placement:

```json
{
  "id": "partner-001",
  "partner": "Mall of the Emirates",
  "location": "Dubai",
  "coordinates": {
    "lat": 25.1181,
    "lng": 55.2006
  }
}
```

If `coordinates` are not provided, the map will use approximate city center coordinates based on the `location` field.

---

## Image Management

### Recommended Sizes

| Image Type           | Dimensions    | Format            | Location                    |
| -------------------- | ------------- | ----------------- | --------------------------- |
| Banner backgrounds   | 1920 x 800 px | JPG/WebP          | `/banners/`                 |
| Partner logos        | 200 x 200 px  | PNG (transparent) | `/partners/`                |
| Offer cards          | 600 x 400 px  | JPG/WebP          | `/offers/`                  |
| Icons                | 48 x 48 px    | SVG/PNG           | `/icons/`                   |
| How-to illustrations | 400 x 400 px  | PNG               | `/howtopay/`, `/howtoearn/` |

### Adding New Images

1. Prepare image in correct dimensions
2. Save with descriptive filename (lowercase, hyphens): `new-partner-logo.png`
3. Upload to appropriate folder
4. Update JSON file with new path: `"logo": "partners/new-partner-logo.png"`

### Supported Formats

- **PNG** - Best for logos with transparency
- **JPG/JPEG** - Best for photos and backgrounds
- **WebP** - Modern format with better compression
- **SVG** - Best for icons and simple graphics

---

## Troubleshooting

### Pages show 404 error

**Cause:** Server not configured for clean URLs

**Solution:** Follow the hosting guide for your server type to enable clean URL handling

### Content not updating after edit

**Cause:** Browser cache

**Solution:**

- Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
- Clear browser cache
- Try incognito/private window

### Images not loading

**Cause:** Incorrect path or missing file

**Solution:**

1. Check file exists in correct folder
2. Verify path in JSON matches exactly (case-sensitive)
3. Use relative paths without leading slash: `partners/logo.png` not `/partners/logo.png`

### Arabic text displaying incorrectly

**Cause:** Encoding issue

**Solution:**

- Save JSON files with UTF-8 encoding
- Use a code editor like VS Code that defaults to UTF-8

### JavaScript errors in console

**Cause:** Usually indicates modified core files

**Solution:**

- Never modify files in `/_next/` folder
- Never modify HTML files directly
- Re-download distribution if core files were changed

### Blank page or loading forever

**Cause:** JavaScript failed to load

**Solution:**

1. Check browser console for errors (F12)
2. Verify `/_next/` folder is complete
3. Check server is serving `.js` files with correct MIME type

---

## Important Warnings

### DO NOT MODIFY

- `/_next/` folder - Contains compiled JavaScript and CSS
- `*.html` files - Pre-rendered with specific asset references
- `manifest.json` - Auto-generated build manifest

### SAFE TO MODIFY

- `/data/**/*.json` - All content configuration files
- Image folders - Replace, add, or remove images
- `.htaccess` / server config - For clean URL support

---

## Version Information

Check `manifest.json` for build information:

```json
{
  "version": "1.0.0",
  "generatedAt": "2024-01-15T10:30:00.000Z"
}
```

---

## Support

For technical issues or questions about hosting, contact the development team.
