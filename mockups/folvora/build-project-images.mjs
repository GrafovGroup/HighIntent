import { mkdir, readdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { studyProjects } from './service-content.mjs';

const sharp = createRequire(import.meta.url)('sharp');
const source = fileURLToPath(new URL('../../public/images/projects/', import.meta.url));
const output = fileURLToPath(new URL('./project-images/', import.meta.url));
const thumbnails = fileURLToPath(new URL('./images/studies/', import.meta.url));
await mkdir(output, { recursive: true });
await mkdir(thumbnails, { recursive: true });
for (const file of await readdir(source)) {
  if (!file.endsWith('.webp')) continue;
  await sharp(join(source, file))
    .grayscale()
    .webp({ nearLossless: true, quality: 65, effort: 5 })
    .toFile(join(output, file));
}

for (const project of studyProjects) {
  for (const view of ['photo', 'en', 'fr']) {
    const file = project + '-' + view + '.webp';
    await sharp(join(output, file))
      .resize({ width: 192, withoutEnlargement: true })
      .webp({ quality: 76 })
      .toFile(join(thumbnails, file));
  }
}
