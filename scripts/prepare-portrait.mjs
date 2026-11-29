/**
 * Create an optimized square portrait for the site.
 * The original file is only read — never moved or modified.
 *
 * Run with: npm run portrait
 * Override the source with: PORTRAIT_SOURCE="path/to/photo.jpg" npm run portrait
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const here = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(here, '..');
const source = path.resolve(
  process.env.PORTRAIT_SOURCE ||
    'C:\\Users\\taha-\\Downloads\\passport_portrait_under_1mb.jpg',
);
const outputDir = path.join(projectRoot, 'public', 'portrait');
const output = path.join(outputDir, 'taha.webp');

try {
  await fs.access(source);
} catch {
  console.error(`Portrait source not found: ${source}`);
  console.error('Set PORTRAIT_SOURCE to the image path and try again.');
  process.exit(1);
}

await fs.mkdir(outputDir, { recursive: true });
await sharp(source, { failOn: 'error' })
  .rotate()
  .resize(640, 640, { fit: 'cover', position: 'attention' })
  .webp({ quality: 85, effort: 5 })
  .toFile(output);

const stat = await fs.stat(output);
console.log(`Portrait written to ${path.relative(projectRoot, output)} (${stat.size} bytes)`);
