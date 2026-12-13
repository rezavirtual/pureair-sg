import fs from 'fs';
import path from 'path';
import { SiteBuilder } from '../src/site-builder.js';

const products = JSON.parse(fs.readFileSync('./data/products-seed.json', 'utf-8'));
const siteBuilder = new SiteBuilder();
await siteBuilder.buildStaticSite(products);
console.log('PureAir SG recompiled successfully with uncropped images and updated dashboard!');

// Permanent AURA Sales Manager SEO / OG / RSS / IndexNow / Cross-Links / Seasonal / Ads post-build hook
try {
  const { execFileSync } = await import('child_process');
  const { fileURLToPath } = await import('url');
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const ROOT = path.resolve(__dirname, '..');
  const winPostBuild = 'C:\\AI\\SG-Affiliate-Hub\\agents\\sales-manager\\post-build-seo.js';
  const localPostBuild = path.join(__dirname, 'aura-post-build', 'post-build-seo.js');
  const postBuild = fs.existsSync(winPostBuild) ? winPostBuild : localPostBuild;
  if (fs.existsSync(postBuild)) {
    execFileSync(process.execPath, [postBuild, 'air', ROOT], { stdio: 'inherit' });
  }
} catch (err) {
  console.warn('[Post-Build Hook] Warning:', err.message);
}