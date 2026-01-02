/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');

// Function to recursively find all files in a directory
function getAllFiles(dirPath, arrayOfFiles = []) {
  const files = fs.readdirSync(dirPath);

  files.forEach(file => {
    const fullPath = path.join(dirPath, file);
    if (fs.statSync(fullPath).isDirectory()) {
      arrayOfFiles = getAllFiles(fullPath, arrayOfFiles);
    } else {
      arrayOfFiles.push(fullPath);
    }
  });

  return arrayOfFiles;
}

// Function to replace strings in a file
function replaceInFile(filePath, searchString, replaceString) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    const originalContent = content;

    content = content.replace(
      new RegExp(searchString.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'),
      replaceString
    );

    if (content !== originalContent) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Updated: ${filePath}`);
      return true;
    }
    return false;
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error.message);
    return false;
  }
}

// Function to fix image paths - convert /image.png to ./image.png (relative to dist root)
function fixImagePaths(content, depth = 0) {
  const prefix = depth > 0 ? '../'.repeat(depth) : './';

  // List of image extensions to handle
  const imageExtensions = ['png', 'jpg', 'jpeg', 'gif', 'svg', 'webp', 'ico'];
  const extPattern = imageExtensions.join('|');

  // Fix src="/image.ext" patterns (but not src="./" or src="http" or src="_next")
  content = content.replace(
    new RegExp(
      `(src|href)="/((?!_next|data|http)[^"]+\\.(${extPattern})(?:\\?[^"]*)?)`,
      'gi'
    ),
    `$1="${prefix}$2`
  );

  // Fix src="/folder/image.ext" patterns for known folders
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

  // Fix Next.js image optimization URLs: _next/image?url=... -> direct image path
  // Pattern: _next/image?url=%2Fbanners%2Ffile.png&w=256&q=75 (or &amp;)
  content = content.replace(
    /_next\/image\?url=([^&"]+)(?:(?:&amp;|&)[^"]*)?/g,
    (match, encodedPath) => {
      const decodedPath = decodeURIComponent(encodedPath);
      // Convert /banners/file.png to ./banners/file.png
      const cleanPath = decodedPath.startsWith('/')
        ? decodedPath.slice(1)
        : decodedPath;
      return `${prefix}${cleanPath}`;
    }
  );

  // Also fix srcSet with image optimization URLs (handles &amp; and regular &)
  content = content.replace(/srcSet="([^"]+)"/g, (match, srcSet) => {
    const fixedSrcSet = srcSet.replace(
      /_next\/image\?url=([^&,\s]+)(?:(?:&amp;|&)[^,\s"]*)?/g,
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

  return content;
}

// Function to fix hidden animated elements - remove opacity:0 and transform that hide content
function fixHiddenAnimatedElements(content) {
  // Fix elements hidden for scroll animations: opacity:0;transform:translateY(20px)
  // These should be visible by default in static export
  content = content.replace(
    /style="([^"]*?)opacity:\s*0([^"]*?)"/g,
    (match, before, after) => {
      // Remove opacity:0 and any transform:translateY
      let newStyle = before + after;
      newStyle = newStyle.replace(/transform:\s*translateY\([^)]+\)\s*;?/g, '');
      newStyle = newStyle.replace(/;\s*;/g, ';').replace(/^;|;$/g, '').trim();
      return newStyle ? `style="${newStyle}"` : '';
    }
  );
  return content;
}

// Function to fix navigation links - convert /en to ./en.html, /en/offers to ./en/offers.html
function fixNavigationLinks(content, currentPath) {
  // Determine depth based on current file path (count path separators)
  const pathParts = currentPath
    .split(/[\/\\]/)
    .filter(p => p && !p.endsWith('.html'));
  const depth = pathParts.length;

  // For root level (index.html, en.html, ar.html): use ./
  // For en/ or ar/ level (en/offers.html): use ../
  // For en/partners/slug.html level: use ../../
  const prefix = depth === 0 ? './' : '../'.repeat(depth);

  // Fix language root links: href="/en" or href="/ar"
  content = content.replace(/href="\/(en|ar)"/g, `href="${prefix}$1.html"`);

  // Fix page links: href="/en/offers" or href="/ar/offers" etc
  content = content.replace(
    /href="\/(en|ar)\/(offers|partners|terms|privacy)"/g,
    `href="${prefix}$1/$2.html"`
  );

  // Fix partner detail links: href="/en/partners/slug"
  content = content.replace(
    /href="\/(en|ar)\/partners\/([^"]+)"/g,
    `href="${prefix}$1/partners/$2.html"`
  );

  return content;
}

// Function to fix _next paths - make them relative based on depth
function fixNextPaths(content, depth = 0) {
  if (depth === 0) {
    // Root level - paths are already correct as _next/
    return content;
  }

  const prefix = '../'.repeat(depth);

  // Fix _next/ paths (but not /_next/ which shouldn't exist after step 2)
  // Match _next/ at the start of attribute values
  content = content.replace(/(href|src)="_next\//g, `$1="${prefix}_next/`);

  // Also fix paths in inline scripts that reference static/chunks/
  // These are in React Server Components payload
  content = content.replace(
    /"static\/chunks\//g,
    `"${prefix}_next/static/chunks/`
  );
  content = content.replace(/"static\/css\//g, `"${prefix}_next/static/css/`);
  content = content.replace(
    /"static\/media\//g,
    `"${prefix}_next/static/media/`
  );

  return content;
}

// Function to process HTML file with all fixes
function processHtmlFile(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    const originalContent = content;

    // Calculate depth from out directory
    const relativePath = path.relative('./out', filePath);
    const depth = (relativePath.match(/[\/\\]/g) || []).length;

    // Fix image paths
    content = fixImagePaths(content, depth);

    // Fix _next paths for nested pages
    content = fixNextPaths(content, depth);

    // Fix navigation links
    content = fixNavigationLinks(content, relativePath);

    // Fix hidden animated elements
    content = fixHiddenAnimatedElements(content);

    if (content !== originalContent) {
      fs.writeFileSync(filePath, content, 'utf8');
      return true;
    }
    return false;
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error.message);
    return false;
  }
}

// Main execution
async function main() {
  const outDir = './out';
  const cssDir = path.join(outDir, '_next/static/css');

  console.log('Starting file replacements...\n');

  // Step 1: Replace /_next/static/ with ../ in CSS files
  console.log('Step 1: Processing CSS files...');
  if (fs.existsSync(cssDir)) {
    const cssFiles = getAllFiles(cssDir);
    let cssUpdatedCount = 0;

    for (const file of cssFiles) {
      if (replaceInFile(file, '/_next/static/', '../')) {
        cssUpdatedCount++;
      }
    }

    console.log(`Updated ${cssUpdatedCount} CSS files\n`);
  } else {
    console.log('CSS directory not found:', cssDir);
  }

  // Step 2: Replace /_next/ with _next/ in all files in ./out/
  console.log('Step 2: Processing all files in ./out/...');
  const allFiles = getAllFiles(outDir);
  let outUpdatedCount = 0;

  for (const file of allFiles) {
    if (replaceInFile(file, '/_next/', '_next/')) {
      outUpdatedCount++;
    }
  }

  console.log(`Updated ${outUpdatedCount} files in ./out/\n`);

  // Step 3: Fix image paths and navigation in HTML files
  console.log('Step 3: Fixing image paths and navigation links...');
  const htmlFiles = allFiles.filter(f => f.endsWith('.html'));
  let htmlUpdatedCount = 0;

  for (const file of htmlFiles) {
    if (processHtmlFile(file)) {
      htmlUpdatedCount++;
    }
  }

  console.log(`Updated ${htmlUpdatedCount} HTML files with fixed paths\n`);
  console.log('File replacement completed!');
}

// Run the script
main().catch(console.error);
