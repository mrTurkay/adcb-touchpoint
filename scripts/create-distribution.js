#!/usr/bin/env node

/**
 * Create Distribution Script
 * Creates a static distribution from Next.js export, preserving _next folder structure
 *
 * Key principle: Keep _next/ folder intact to preserve React hydration and module loading
 * Only fix HTML paths to use relative references instead of absolute
 *
 * Usage: node scripts/create-distribution.js
 */

const fs = require('fs');
const path = require('path');

// Paths
const ROOT_DIR = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT_DIR, 'out');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

// Ensure directory exists
function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

// Remove directory recursively
function removeDir(dir) {
  if (fs.existsSync(dir)) {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

// Copy file
function copyFile(src, dest) {
  ensureDir(path.dirname(dest));
  fs.copyFileSync(src, dest);
}

// Copy directory recursively
function copyDir(src, dest, filter = () => true) {
  ensureDir(dest);

  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (!filter(entry.name, srcPath)) continue;

    if (entry.isDirectory()) {
      copyDir(srcPath, destPath, filter);
    } else {
      copyFile(srcPath, destPath);
    }
  }
}

// Read file content
function readFile(filePath) {
  return fs.readFileSync(filePath, 'utf-8');
}

// Write file content
function writeFile(filePath, content) {
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, content);
}

// Walk directory and get all files
function walkDir(dir, files = []) {
  if (!fs.existsSync(dir)) return files;

  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkDir(fullPath, files);
    } else {
      files.push(fullPath);
    }
  }

  return files;
}

// Rewrite paths in HTML files - convert absolute to relative, preserve _next structure
function rewriteHtmlPaths(content, depth = 0) {
  const prefix = depth > 0 ? '../'.repeat(depth) : './';

  // Convert absolute _next paths to relative (keep _next folder name!)
  content = content
    .replace(/"\/_next\//g, `"${prefix}_next/`)
    .replace(/'\/_next\//g, `'${prefix}_next/`);

  // Also handle case where fixOutput.js already converted /_next/ to _next/
  // For nested pages, we need to add the proper prefix
  if (depth > 0) {
    // Fix _next/ paths that don't have proper prefix yet (from fixOutput.js step 2)
    // This handles both HTML attributes and inline script paths
    content = content.replace(/(href|src)="_next\//g, `$1="${prefix}_next/`);

    // Fix _next/ paths in inline scripts (RSC payload) - these don't have href|src prefix
    // Match "_next/static/ but NOT already prefixed with ../
    content = content.replace(/"_next\/static\//g, `"${prefix}_next/static/`);

    // Fix image paths that were already converted to ./ by fixOutput.js
    // Convert ./path to ../path (or ../../path for depth 2)
    content = content.replace(/(href|src)="\.\/([^"]+)"/g, `$1="${prefix}$2"`);

    // Fix React Server Component paths in inline scripts
    content = content.replace(
      /"static\/chunks\//g,
      `"${prefix}_next/static/chunks/`
    );
    content = content.replace(/"static\/css\//g, `"${prefix}_next/static/css/`);
    content = content.replace(
      /"static\/media\//g,
      `"${prefix}_next/static/media/`
    );
  }

  // Fix absolute image paths - convert /image.png to relative
  const imageExtensions = 'png|jpg|jpeg|gif|svg|webp|ico';
  content = content.replace(
    new RegExp(
      `(src|href)="/((?!_next|data|http)[^"]+\\.(${imageExtensions})(?:\\?[^"]*)?)`,
      'gi'
    ),
    `$1="${prefix}$2`
  );

  // Fix known folder paths (banners, icons, etc.) - these are in public folder
  const knownFolders = [
    'banners',
    'icons',
    'howtopay',
    'howtoearn',
    'download',
    'svg',
    'partners',
    'offers',
    'bonus-cards',
    'map-locations',
    'calculator',
  ];
  for (const folder of knownFolders) {
    content = content.replace(
      new RegExp(`(src|href)="/${folder}/([^"]+)`, 'gi'),
      `$1="${prefix}${folder}/$2`
    );
  }

  // Fix Next.js image optimization URLs - these won't work in static hosting
  // Convert /_next/image?url=%2Fbanners%2Ffile.png&w=256&q=75 to ./banners/file.png
  content = content.replace(
    new RegExp(
      `${prefix.replace(/\./g, '\\.')}_next/image\\?url=([^&"]+)(?:(?:&amp;|&)[^"]*)?`,
      'g'
    ),
    (match, encodedPath) => {
      const decodedPath = decodeURIComponent(encodedPath);
      // Remove leading slash from decoded path
      const cleanPath = decodedPath.startsWith('/')
        ? decodedPath.slice(1)
        : decodedPath;
      return `${prefix}${cleanPath}`;
    }
  );

  // Also fix srcSet with image optimization URLs
  content = content.replace(/srcSet="([^"]+)"/g, (match, srcSet) => {
    const fixedSrcSet = srcSet.replace(
      new RegExp(
        `${prefix.replace(/\./g, '\\.')}_next/image\\?url=([^&,\\s]+)(?:(?:&amp;|&)[^,\\s"]*)?`,
        'g'
      ),
      (m, encodedPath) => {
        const decodedPath = decodeURIComponent(encodedPath);
        const cleanPath = decodedPath.startsWith('/')
          ? decodedPath.slice(1)
          : decodedPath;
        return `${prefix}${cleanPath}`;
      }
    );
    return `srcSet="${fixedSrcSet}"`;
  });

  // Fix navigation links - add .html extension for static hosting
  content = content.replace(/href="\/(en|ar)"/g, `href="${prefix}$1.html"`);
  content = content.replace(
    /href="\/(en|ar)\/(offers|partners|terms|privacy)"/g,
    `href="${prefix}$1/$2.html"`
  );
  content = content.replace(
    /href="\/(en|ar)\/partners\/([^"]+)"/g,
    `href="${prefix}$1/partners/$2.html"`
  );

  // Fix hidden animated elements (remove opacity:0 that hides content waiting for JS)
  content = content.replace(
    /style="([^"]*?)opacity:\s*0([^"]*?)"/g,
    (match, before, after) => {
      let newStyle = before + after;
      newStyle = newStyle.replace(/transform:\s*translateY\([^)]+\)\s*;?/g, '');
      newStyle = newStyle.replace(/;\s*;/g, ';').replace(/^;|;$/g, '').trim();
      return newStyle ? `style="${newStyle}"` : '';
    }
  );

  return content;
}

// Main function
async function main() {
  console.log('\n📦 Creating distribution package...\n');

  // Check if out directory exists
  if (!fs.existsSync(OUT_DIR)) {
    console.error(
      '❌ Error: "out" directory not found. Run "npm run build:prod" first.'
    );
    process.exit(1);
  }

  // Clean dist directory
  console.log('🧹 Cleaning dist directory...');
  removeDir(DIST_DIR);
  ensureDir(DIST_DIR);

  // Copy and process root HTML files
  console.log('📄 Processing HTML files...');
  const htmlFiles = fs.readdirSync(OUT_DIR).filter(f => f.endsWith('.html'));

  for (const file of htmlFiles) {
    let content = readFile(path.join(OUT_DIR, file));
    content = rewriteHtmlPaths(content, 0);
    writeFile(path.join(DIST_DIR, file), content);
    console.log(`  ✓ ${file}`);
  }

  // Copy index.html from en.html if it doesn't exist
  if (!htmlFiles.includes('index.html') && htmlFiles.includes('en.html')) {
    let content = readFile(path.join(OUT_DIR, 'en.html'));
    content = rewriteHtmlPaths(content, 0);
    writeFile(path.join(DIST_DIR, 'index.html'), content);
    console.log('  ✓ index.html (from en.html)');
  }

  // Copy language subdirectories (en/, ar/)
  console.log('\n📁 Processing language directories...');
  for (const lang of ['en', 'ar']) {
    const langDir = path.join(OUT_DIR, lang);
    if (fs.existsSync(langDir)) {
      const langFiles = walkDir(langDir);
      for (const file of langFiles) {
        if (file.endsWith('.html')) {
          const relativePath = path.relative(OUT_DIR, file);
          // Calculate depth: en/offers.html = 1, en/partners/slug.html = 2
          const depth = relativePath.split(path.sep).length - 1;
          let content = readFile(file);
          content = rewriteHtmlPaths(content, depth);
          writeFile(path.join(DIST_DIR, relativePath), content);
        }
      }
      console.log(`  ✓ ${lang}/`);
    }
  }

  // Create index.html in language directories for /en/ and /ar/ URLs
  console.log('\n📄 Creating directory index files...');
  for (const lang of ['en', 'ar']) {
    const langHtmlPath = path.join(OUT_DIR, `${lang}.html`);
    if (fs.existsSync(langHtmlPath)) {
      let content = readFile(langHtmlPath);
      // Rewrite paths for depth 1 (inside /en/ or /ar/ directory)
      content = rewriteHtmlPaths(content, 1);
      writeFile(path.join(DIST_DIR, lang, 'index.html'), content);
      console.log(`  ✓ ${lang}/index.html`);
    }
  }

  // Copy _next folder AS-IS (preserve React module loading)
  console.log('\n🎨 Copying _next folder (preserving structure)...');
  const nextDir = path.join(OUT_DIR, '_next');
  if (fs.existsSync(nextDir)) {
    copyDir(nextDir, path.join(DIST_DIR, '_next'));
    const nextFiles = walkDir(path.join(DIST_DIR, '_next'));
    console.log(`  ✓ _next/ (${nextFiles.length} files)`);

    // Fix webpack publicPath to use absolute paths
    // This ensures dynamic chunk loading works from nested URLs like /ar/
    console.log('  🔧 Fixing webpack publicPath...');
    const webpackFiles = nextFiles.filter(
      f => f.includes('webpack-') && f.endsWith('.js')
    );
    for (const webpackFile of webpackFiles) {
      let content = readFile(webpackFile);
      // Change relative "_next/" to absolute "/_next/"
      content = content.replace(/"_next\//g, '"/_next/');
      writeFile(webpackFile, content);
      console.log(`    ✓ Fixed ${path.basename(webpackFile)}`);
    }
  }

  // Copy public assets to dist root (same structure as public folder)
  console.log('\n🖼️ Copying public assets...');
  const assetFolders = [
    'banners',
    'bonus-cards',
    'calculator',
    'download',
    'howtoearn',
    'howtopay',
    'icons',
    'map-locations',
    'offers',
    'partners',
    'svg',
  ];

  for (const folder of assetFolders) {
    const srcDir = path.join(PUBLIC_DIR, folder);
    if (fs.existsSync(srcDir)) {
      copyDir(
        srcDir,
        path.join(DIST_DIR, folder),
        name => !name.startsWith('.')
      );
      console.log(`  ✓ ${folder}/`);
    }
  }

  // Copy root-level images from public to dist root
  const rootImages = fs
    .readdirSync(PUBLIC_DIR)
    .filter(f => /\.(png|jpg|jpeg|webp|svg|ico)$/i.test(f));

  for (const img of rootImages) {
    copyFile(path.join(PUBLIC_DIR, img), path.join(DIST_DIR, img));
  }
  console.log(`  ✓ Root images (${rootImages.length} files)`);

  // Copy data directory
  console.log('\n📊 Copying data config...');
  const dataDir = path.join(PUBLIC_DIR, 'data');
  if (fs.existsSync(dataDir)) {
    copyDir(
      dataDir,
      path.join(DIST_DIR, 'data'),
      name => !name.startsWith('.')
    );
    console.log('  ✓ data/');
  } else {
    console.log('  ⚠ data/ directory not found - run generate:config first');
  }

  // Copy documentation templates
  console.log('\n📝 Adding documentation...');
  const readmeTemplate = path.join(__dirname, 'templates', 'README.md');
  if (fs.existsSync(readmeTemplate)) {
    copyFile(readmeTemplate, path.join(DIST_DIR, 'README.md'));
    console.log('  ✓ README.md');
  }
  const clientGuide = path.join(__dirname, 'templates', 'CLIENT_GUIDE.md');
  if (fs.existsSync(clientGuide)) {
    copyFile(clientGuide, path.join(DIST_DIR, 'CLIENT_GUIDE.md'));
    console.log('  ✓ CLIENT_GUIDE.md');
  }
  const distSummary = path.join(
    __dirname,
    'templates',
    'DISTRIBUTION_SUMMARY.md'
  );
  if (fs.existsSync(distSummary)) {
    copyFile(distSummary, path.join(DIST_DIR, 'DISTRIBUTION_SUMMARY.md'));
    console.log('  ✓ DISTRIBUTION_SUMMARY.md');
  }

  // Generate file manifest
  console.log('\n📋 Generating manifest...');
  const manifest = {
    version: '1.0.0',
    generatedAt: new Date().toISOString(),
    structure: {
      description: 'Static distribution with preserved Next.js structure',
      folders: {
        '_next/': 'Next.js static assets (JS, CSS, fonts) - DO NOT MODIFY',
        'data/': 'JSON config files - EDIT THESE to update content',
        'en/, ar/': 'Language-specific HTML pages',
        'banners/, icons/, etc.': 'Image assets - add/replace images here',
      },
    },
    files: {
      html: walkDir(DIST_DIR)
        .filter(f => f.endsWith('.html'))
        .map(f => path.relative(DIST_DIR, f)),
      next: walkDir(path.join(DIST_DIR, '_next')).length,
      data: fs.existsSync(path.join(DIST_DIR, 'data'))
        ? walkDir(path.join(DIST_DIR, 'data')).map(f =>
            path.relative(DIST_DIR, f)
          )
        : [],
    },
  };
  writeFile(
    path.join(DIST_DIR, 'manifest.json'),
    JSON.stringify(manifest, null, 2)
  );
  console.log('  ✓ manifest.json');

  // Summary
  const totalHtml = manifest.files.html.length;
  const totalNext = manifest.files.next;
  const totalData = manifest.files.data.length;
  console.log('\n✅ Distribution package created!\n');
  console.log(`   📂 Output: ${DIST_DIR}`);
  console.log(`   📄 HTML files: ${totalHtml}`);
  console.log(`   🎨 _next assets: ${totalNext}`);
  console.log(`   📊 Data files: ${totalData}`);
  console.log(
    '\n   To deploy, copy the contents of /dist to your web server.\n'
  );
}

// Run
main().catch(err => {
  console.error('❌ Error:', err.message);
  process.exit(1);
});
