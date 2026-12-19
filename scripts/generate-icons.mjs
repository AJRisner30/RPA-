import fs from 'fs';
import path from 'path';
import { Resvg } from '@resvg/resvg-js';

const SOURCE_LOGO_PATH = path.resolve(
  'public/assets/aistudio/Gemini_Generated_Image_414c4baf712583ec_196f965b.png'
);

function createIconSvg(logoDataUri, { canvasSize = 512, paddingPct = 0.08, transparentBg = false } = {}) {
  const logoSize = Math.round(canvasSize * (1 - paddingPct * 2));
  const offset = Math.round((canvasSize - logoSize) / 2);

  const bgMarkup = transparentBg
    ? ''
    : `
  <defs>
    <radialGradient id="tacticalBgGlow" cx="50%" cy="46%" r="62%">
      <stop offset="0%" stop-color="#1b2638" />
      <stop offset="55%" stop-color="#0b1320" />
      <stop offset="100%" stop-color="#070b12" />
    </radialGradient>
  </defs>
  <rect width="${canvasSize}" height="${canvasSize}" fill="url(#tacticalBgGlow)" />`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${canvasSize} ${canvasSize}" width="${canvasSize}" height="${canvasSize}">${bgMarkup}
  <image href="${logoDataUri}" x="${offset}" y="${offset}" width="${logoSize}" height="${logoSize}" preserveAspectRatio="xMidYMid meet" />
</svg>`;
}

function renderPng(svg, size) {
  const resvg = new Resvg(svg, {
    fitTo: { mode: 'width', value: size },
  });
  return resvg.render().asPng();
}

async function main() {
  if (!fs.existsSync(SOURCE_LOGO_PATH)) {
    throw new Error(`Source logo not found at ${SOURCE_LOGO_PATH}`);
  }

  console.log('Building high-resolution PWA and App Store icons from Patrol Ready Performance logo...');

  const logoBase64 = fs.readFileSync(SOURCE_LOGO_PATH).toString('base64');
  const logoDataUri = `data:image/png;base64,${logoBase64}`;

  // 1. Standard App Icon (opaque tactical dark background, 6% breathing room)
  const standardSvg = createIconSvg(logoDataUri, { canvasSize: 1024, paddingPct: 0.06, transparentBg: false });

  // 2. Maskable Icon (opaque tactical dark background, 14% safe-zone padding so Android circle/squircle masks never clip)
  const maskableSvg = createIconSvg(logoDataUri, { canvasSize: 512, paddingPct: 0.14, transparentBg: false });

  // 3. Apple Touch Icon & App Store 1024x1024 Icon (opaque, crisp framing)
  const appStoreSvg = createIconSvg(logoDataUri, { canvasSize: 1024, paddingPct: 0.07, transparentBg: false });

  // 4. Browser Favicon PNG (transparent background so it floats cleanly in browser tabs)
  const faviconSvg = createIconSvg(logoDataUri, { canvasSize: 192, paddingPct: 0.02, transparentBg: true });

  const pwa192 = renderPng(standardSvg, 192);
  fs.writeFileSync('public/pwa-192x192.png', pwa192);
  console.log('✓ public/pwa-192x192.png (192x192)');

  const pwa512 = renderPng(standardSvg, 512);
  fs.writeFileSync('public/pwa-512x512.png', pwa512);
  console.log('✓ public/pwa-512x512.png (512x512)');

  const maskable512 = renderPng(maskableSvg, 512);
  fs.writeFileSync('public/pwa-maskable-512x512.png', maskable512);
  console.log('✓ public/pwa-maskable-512x512.png (512x512 maskable safe-zone)');

  const appleTouch = renderPng(appStoreSvg, 180);
  fs.writeFileSync('public/apple-touch-icon.png', appleTouch);
  console.log('✓ public/apple-touch-icon.png (180x180)');

  const appStore1024 = renderPng(appStoreSvg, 1024);
  fs.writeFileSync('public/app-store-icon-1024x1024.png', appStore1024);
  console.log('✓ public/app-store-icon-1024x1024.png (1024x1024 App Store / Play Store icon)');

  const faviconPng = renderPng(faviconSvg, 64);
  fs.writeFileSync('public/favicon.png', faviconPng);
  console.log('✓ public/favicon.png (64x64)');

  if (fs.existsSync('dist')) {
    fs.writeFileSync('dist/pwa-192x192.png', pwa192);
    fs.writeFileSync('dist/pwa-512x512.png', pwa512);
    fs.writeFileSync('dist/pwa-maskable-512x512.png', maskable512);
    fs.writeFileSync('dist/apple-touch-icon.png', appleTouch);
    fs.writeFileSync('dist/app-store-icon-1024x1024.png', appStore1024);
    fs.writeFileSync('dist/favicon.png', faviconPng);
    console.log('✓ Synced to dist/');
  }

  console.log('All app icons generated successfully!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
