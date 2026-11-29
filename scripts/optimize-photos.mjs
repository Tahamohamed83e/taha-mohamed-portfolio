/**
 * Build optimized, web-ready copies of the original photographs.
 *
 * The originals are only read — never moved, renamed or modified.
 * Run with: npm run photos
 *
 * Optional: set PHOTO_SOURCE_DIR to a different source folder.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const here = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(here, '..');
const sourceDir = path.resolve(
  process.env.PHOTO_SOURCE_DIR || path.join(projectRoot, '..'),
);
const outDir = path.join(projectRoot, 'public', 'photos');
const fullDir = path.join(outDir, 'full');
const thumbDir = path.join(outDir, 'thumb');
const manifestPath = path.join(projectRoot, 'src', 'content', 'photoManifest.json');

const SUPPORTED = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.tif', '.tiff']);

async function main() {
  await fs.mkdir(fullDir, { recursive: true });
  await fs.mkdir(thumbDir, { recursive: true });

  const entries = await fs.readdir(sourceDir, { withFileTypes: true });
  // OneDrive placeholders appear as reparse points/symlinks rather than plain
  // files. Include them so an unavailable original is reported, not ignored.
  const files = entries.filter((entry) => !entry.isDirectory() && !entry.name.startsWith('.'));
  const photos = [];
  const unsupported = [];
  const errors = [];

  for (const file of files) {
    const ext = path.extname(file.name).toLowerCase();
    if (!SUPPORTED.has(ext)) {
      unsupported.push({ name: file.name, reason: `Unsupported format: ${ext || 'none'}` });
      continue;
    }

    const source = path.join(sourceDir, file.name);
    const id = path
      .basename(file.name, ext)
      .normalize('NFKD')
      .replace(/[^a-zA-Z0-9_-]/g, '-')
      .replace(/-+/g, '-');

    try {
      const pipeline = sharp(source, { failOn: 'error' }).rotate();
      const metadata = await pipeline.metadata();
      if (!metadata.width || !metadata.height) {
        throw new Error('Image has no readable dimensions');
      }

      const stats = await sharp(source, { failOn: 'error' }).rotate().stats();
      const dominant = stats.dominant ?? { r: 244, g: 241, b: 232 };
      const dominantHex =
        '#' +
        [dominant.r, dominant.g, dominant.b]
          .map((channel) => Math.round(channel).toString(16).padStart(2, '0'))
          .join('');

      await sharp(source, { failOn: 'error' })
        .rotate()
        .resize({ width: 2200, height: 2200, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 84, effort: 5 })
        .toFile(path.join(fullDir, `${id}.webp`));

      await sharp(source, { failOn: 'error' })
        .rotate()
        .resize({ width: 1000, height: 1000, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 78, effort: 4 })
        .toFile(path.join(thumbDir, `${id}.webp`));

      const blurBuffer = await sharp(source, { failOn: 'error' })
        .rotate()
        .resize({ width: 24, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 45 })
        .toBuffer();

      const fullStat = await fs.stat(path.join(fullDir, `${id}.webp`));
      const thumbStat = await fs.stat(path.join(thumbDir, `${id}.webp`));

      photos.push({
        id,
        source: file.name,
        full: `/photos/full/${id}.webp`,
        thumb: `/photos/thumb/${id}.webp`,
        blur: `data:image/webp;base64,${blurBuffer.toString('base64')}`,
        width: metadata.width,
        height: metadata.height,
        orientation: metadata.width > metadata.height ? 'landscape' : metadata.width < metadata.height ? 'portrait' : 'square',
        dominant: dominantHex,
        fullBytes: fullStat.size,
        thumbBytes: thumbStat.size,
      });
    } catch (error) {
      errors.push({ name: file.name, reason: error instanceof Error ? error.message : String(error) });
    }
  }

  photos.sort((a, b) => a.source.localeCompare(b.source, 'en', { numeric: true }));

  const manifest = {
    generatedAt: new Date().toISOString(),
    sourceDirectory: path.relative(projectRoot, sourceDir) || '.',
    photos,
    unsupported,
    errors,
  };

  await fs.writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');

  console.log(`Optimized ${photos.length} photograph(s) from ${sourceDir}`);
  if (unsupported.length) {
    console.warn(`Skipped ${unsupported.length} unsupported file(s):`);
    for (const file of unsupported) console.warn(`  - ${file.name}: ${file.reason}`);
  }
  if (errors.length) {
    console.error(`Failed to process ${errors.length} file(s):`);
    for (const file of errors) console.error(`  - ${file.name}: ${file.reason}`);
  }
  console.log(`Manifest written to ${path.relative(projectRoot, manifestPath)}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
