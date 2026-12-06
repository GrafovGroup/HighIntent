import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const folvora = process.argv.includes('--folvora');
const defaultOutput = new URL(folvora ? '../mockups/folvora/dist' : '../dist', import.meta.url);
export const buildDirectory = resolve(process.env.BUILD_DIR || fileURLToPath(defaultOutput));
