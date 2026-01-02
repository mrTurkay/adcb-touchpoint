import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const iconsDir = path.join(__dirname, '../icons');
const indexFile = path.join(iconsDir, 'index.ts');

function generateIconExports() {
  // Get all .tsx files in the icons directory (excluding index.ts)
  const iconFiles = fs
    .readdirSync(iconsDir)
    .filter(file => file.endsWith('.tsx') && file !== 'index.ts')
    .map(file => file.replace('.tsx', ''));

  // Generate export statements
  const exports = iconFiles.map(
    iconName => `export { default as ${iconName} } from './${iconName}';`
  );

  // Create the index.ts content
  const content = `// Auto-generated icon exports - do not edit manually
// Run: node src/components/Icon/scripts/generate-icons.js
${exports.join('\n')}\n`;

  // Write to index.ts
  fs.writeFileSync(indexFile, content);
  console.log(
    `Generated exports for ${iconFiles.length} icons:`,
    iconFiles.join(', ')
  );
}

// Run the generator
generateIconExports();
