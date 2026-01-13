import sharp from 'sharp';
import fs from 'fs';

// Create PNG icons from SVG sources
const icons = [
  { input: './public/pwa-64x64.svg', output: './public/pwa-64x64.png', size: 64 },
  { input: './public/pwa-192x192.svg', output: './public/pwa-192x192.png', size: 192 },
  { input: './public/pwa-512x512.svg', output: './public/pwa-512x512.png', size: 512 },
  { input: './public/mask-icon.svg', output: './public/maskable-icon-512x512.png', size: 512 },
  { input: './public/pwa-512x512.svg', output: './public/apple-touch-icon.png', size: 180 }
];

async function generateIcons() {
  console.log('Generating PWA icons...\n');

  for (const icon of icons) {
    try {
      await sharp(icon.input)
        .resize(icon.size, icon.size)
        .png()
        .toFile(icon.output);
      console.log(`✓ Created ${icon.output} (${icon.size}x${icon.size})`);
    } catch (error) {
      console.error(`✗ Failed to create ${icon.output}:`, error.message);
    }
  }

  console.log('\nIcon generation complete!');
}

generateIcons();
