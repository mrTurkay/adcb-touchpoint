# ADCB TouchPoints - Client Setup Guide

This guide is for clients who have received the static distribution package. You can update content and images without any coding or build tools.

---

## Quick Start

1. **Extract** the ZIP file to your web server
2. **Configure** your server (see [Server Setup](#server-setup))
3. **Test** by opening your website
4. **Customize** content by editing JSON files in `/data/`

---

## What You Can Change

| What     | How           | Location                                                   |
| -------- | ------------- | ---------------------------------------------------------- |
| Offers   | Edit JSON     | `/data/en/offers.json`, `/data/ar/offers.json`             |
| Partners | Edit JSON     | `/data/en/partners.json`, `/data/ar/partners.json`         |
| Banners  | Edit JSON     | `/data/en/banners.json`, `/data/ar/banners.json`           |
| UI Text  | Edit JSON     | `/data/en/translations.json`, `/data/ar/translations.json` |
| FAQ      | Edit JSON     | `/data/en/faq.json`, `/data/ar/faq.json`                   |
| Images   | Replace files | `/banners/`, `/partners/`, `/offers/`, `/icons/`           |

### What You Cannot Change

- Files in `/_next/` folder (application code)
- HTML files (they reference compiled assets)
- Page layouts or functionality

---

## Server Setup

Your web server must support **clean URLs** (serving `.html` files without the extension).

### Apache (Most Common)

Create a file named `.htaccess` in your website root folder with this content:

```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME}.html -f
RewriteRule ^(.+)$ $1.html [L]
```

### Nginx

Add this to your server configuration:

```nginx
location / {
    try_files $uri $uri.html $uri/ =404;
}
```

### cPanel Hosting

1. Log into cPanel
2. Open **File Manager**
3. Navigate to `public_html`
4. Upload all files from the ZIP
5. Create `.htaccess` file with the Apache config above

---

## Enabling Google Maps

The interactive map requires a Google Maps API key. **You must provide your API key to the development team** so they can build a version with your key included.

### Step 1: Get Your API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a project (or use existing)
3. Go to **APIs & Services** → **Library**
4. Search and enable **Maps JavaScript API**
5. Go to **APIs & Services** → **Credentials**
6. Click **Create Credentials** → **API Key**
7. Copy the key

### Step 2: Secure Your API Key

1. Click on your API key in Credentials
2. Under **Application restrictions**, select **HTTP referrers**
3. Add your domains:
   ```
   https://yourdomain.com/*
   https://www.yourdomain.com/*
   ```
4. Under **API restrictions**, select **Restrict key**
5. Choose **Maps JavaScript API**
6. Save

### Step 3: Request Updated Build

Send your API key to the development team. They will provide an updated ZIP file with your map enabled.

### Billing Note

Google Maps requires a billing account but offers $200/month free credit (approximately 28,000 map loads). For most websites, this covers all usage at no cost.

---

## Updating Content

### Adding a New Offer

1. Open `/data/en/offers.json` in a text editor (Notepad++, VS Code, or similar)

2. Find the `"items"` array and add a new entry:

```json
{
  "id": "offer-new-001",
  "badge": "New",
  "logo": "partners/your-partner-logo.png",
  "image": "offers/your-offer-image.jpg",
  "partner": "Partner Name",
  "description": "Your offer description here...",
  "category": "Shopping",
  "location": "Dubai",
  "type": "touchpoints",
  "points": 5000
}
```

3. Add the same offer to `/data/ar/offers.json` with Arabic text

4. Upload your images to `/partners/` and `/offers/` folders

5. Save and refresh your browser

### Adding a New Partner

1. Open `/data/en/partners.json`

2. Add a new entry to the `"items"` array:

```json
{
  "id": "partner-new-001",
  "slug": "partner-url-name",
  "badge": "New Partner",
  "logo": "partners/partner-logo.png",
  "partner": "Partner Name",
  "description": "Partner description...",
  "category": "Shopping",
  "location": "Dubai",
  "type": "touchpoints-max",
  "points": 3000,
  "coordinates": {
    "lat": 25.2048,
    "lng": 55.2708
  }
}
```

3. Add Arabic version to `/data/ar/partners.json`

4. Upload logo to `/partners/` folder

### Updating Banner Text

1. Open `/data/en/banners.json`

2. Edit the text fields:

```json
{
  "id": "banner-001",
  "category": "TOUCHPOINTS",
  "title": "Your New Banner Title",
  "description": "Your banner description text...",
  "cta": "Button Text",
  "bgImage": "banners/your-background.jpg"
}
```

3. Update Arabic version in `/data/ar/banners.json`

### Changing UI Text (Labels, Buttons)

1. Open `/data/en/translations.json`

2. Find and edit the text you want to change:

```json
{
  "headerCTA": "Download App",
  "linkHome": "Home",
  "linkOffers": "Offers",
  "linkPartners": "Partners",
  "footerCopyright": "© 2024 ADCB. All rights reserved."
}
```

3. Update Arabic in `/data/ar/translations.json`

---

## Replacing Images

### Image Locations

| Image Type         | Folder       | Recommended Size               |
| ------------------ | ------------ | ------------------------------ |
| Banner backgrounds | `/banners/`  | 1920 x 800 px                  |
| Partner logos      | `/partners/` | 200 x 200 px (transparent PNG) |
| Offer images       | `/offers/`   | 600 x 400 px                   |
| Icons              | `/icons/`    | 48 x 48 px                     |

### How to Replace

1. Prepare your new image with the correct dimensions
2. Name it exactly the same as the file you're replacing, OR
3. Use a new name and update the JSON file to point to it

### Example: Replacing a Partner Logo

**Option A: Same filename**

1. Create new logo as `mall-emirates.png`
2. Upload to `/partners/` folder, replacing the existing file

**Option B: New filename**

1. Create new logo as `mall-emirates-new.png`
2. Upload to `/partners/` folder
3. Edit `/data/en/partners.json` and `/data/ar/partners.json`
4. Change `"logo": "partners/mall-emirates.png"` to `"logo": "partners/mall-emirates-new.png"`

---

## Field Reference

### Offer/Partner Types

| Value             | Description                  |
| ----------------- | ---------------------------- |
| `touchpoints`     | Standard TouchPoints program |
| `touchpoints-max` | TouchPoints MAX exclusive    |
| `all`             | Available for both programs  |

### Categories

- Travel
- Shopping
- Dining
- Entertainment
- Electronics
- Lifestyle

### Locations (UAE)

- Dubai
- Abu Dhabi
- Sharjah
- Ajman
- Fujairah
- Ras Al Khaimah
- Umm Al Quwain
- Al Ain

---

## Testing Your Changes

After making changes:

1. **Save** all modified files
2. **Upload** to your web server (if editing locally)
3. **Hard refresh** your browser:
   - Windows: `Ctrl + Shift + R`
   - Mac: `Cmd + Shift + R`
4. **Check** both English (`/en`) and Arabic (`/ar`) versions

---

## Common Issues

### Changes not appearing

- Hard refresh your browser (Ctrl+Shift+R)
- Clear browser cache
- Check you saved the file
- Verify you uploaded to the correct folder

### Page shows error or is blank

- Check JSON syntax (missing comma, quote, or bracket)
- Use [JSONLint](https://jsonlint.com/) to validate your JSON
- Restore from backup if needed

### Images not loading

- Check filename matches exactly (case-sensitive)
- Verify file is in correct folder
- Check path in JSON file

### Arabic text looks wrong

- Ensure file is saved as UTF-8 encoding
- Use a proper text editor (VS Code, Notepad++), not Word

### Map not working

- Contact development team with your Google Maps API key
- They will provide an updated build

---

## Folder Structure

```
your-website/
├── index.html              # Homepage (English)
├── en.html                 # English homepage
├── ar.html                 # Arabic homepage
├── en/                     # English pages
│   ├── offers.html
│   ├── partners.html
│   └── partners/           # Partner detail pages
├── ar/                     # Arabic pages
├── _next/                  # DO NOT MODIFY
├── data/                   # YOUR CONTENT (edit these)
│   ├── en/                 # English content
│   │   ├── offers.json
│   │   ├── partners.json
│   │   ├── banners.json
│   │   └── translations.json
│   └── ar/                 # Arabic content
├── banners/                # Banner images
├── partners/               # Partner logos
├── offers/                 # Offer images
├── icons/                  # Icon images
└── .htaccess               # Server config (create this)
```

---

## Need Help?

Contact the development team for:

- Google Maps API key setup
- New page layouts or features
- Bug fixes
- Technical issues

For content updates (offers, partners, text, images), use this guide.
