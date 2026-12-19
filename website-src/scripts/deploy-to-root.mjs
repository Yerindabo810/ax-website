import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');
const deployRoot = path.resolve(projectRoot, '..');

if (!fs.existsSync(distDir)) {
  throw new Error(`Build output directory not found: ${distDir}`);
}

const distAstroDir = path.join(distDir, '_astro');
const targetAstroDir = path.join(deployRoot, '_astro');

if (fs.existsSync(targetAstroDir)) {
  fs.rmSync(targetAstroDir, { recursive: true, force: true });
}
if (fs.existsSync(distAstroDir)) {
  fs.cpSync(distAstroDir, targetAstroDir, { recursive: true });
}

const entries = fs.readdirSync(distDir, { withFileTypes: true });
const copiedPages = [];

for (const entry of entries) {
  if (entry.isFile() && entry.name.endsWith('.html')) {
    const srcPath = path.join(distDir, entry.name);
    const destPath = path.join(deployRoot, entry.name);
    let html = fs.readFileSync(srcPath, 'utf8');

    // Keep asset paths compatible with both domain root (axtechnologies.net) and XAMPP subfolders (/ax-website/)
    html = html
      .replaceAll('"/_astro/', '"_astro/')
      .replaceAll("'/_astro/", "'_astro/");

    fs.writeFileSync(destPath, html, 'utf8');
    copiedPages.push(entry.name);
  }
}

console.log(`Deployed ${copiedPages.length} HTML pages and _astro bundle to ${deployRoot}:`);
console.log(copiedPages.map((p) => `  - ${p}`).join('\n'));
