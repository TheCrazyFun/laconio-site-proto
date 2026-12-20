import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distIndexPath = path.resolve(__dirname, '../dist/index.html');

if (!fs.existsSync(distIndexPath)) {
  console.error('[patch-standalone] dist/index.html not found');
  process.exit(1);
}

let html = fs.readFileSync(distIndexPath, 'utf8');

// 1. Remove crossorigin attributes only on local stylesheet/asset links (keep fonts.gstatic.com preconnect intact)
html = html.replace(
  /<link([^>]*?href="(?:\.\/|\/)?assets\/[^"]*"[^>]*?)\s+crossorigin(?:="[^"]*")?([^>]*?)>/gi,
  '<link$1$2>',
);
html = html.replace(
  /<link([^>]*?)\s+crossorigin(?:="[^"]*")?([^>]*?href="(?:\.\/|\/)?assets\/[^"]*"[^>]*?)>/gi,
  '<link$1$2>',
);

// 2. Extract the built bundle script tag (Vite emits <script type="module" crossorigin src="./assets/app.js"></script>)
let scriptSrc = './assets/app.js';
html = html.replace(
  /\s*<script[^>]*\bsrc="([^"]+)"[^>]*><\/script>/gi,
  (match, src) => {
    if (src.includes('assets/')) {
      scriptSrc = src.startsWith('./') ? src : `./${src.replace(/^\/+/, '')}`;
      return '';
    }
    return match;
  },
);

// 3. Inject classic defer script right before </body> so #root exists and file:/// has zero CORS errors
const classicScript = `    <script defer src="${scriptSrc}"></script>\n  </body>`;
if (html.includes('</body>')) {
  html = html.replace('</body>', classicScript);
} else {
  html += `\n<script defer src="${scriptSrc}"></script>\n`;
}

fs.writeFileSync(distIndexPath, html, 'utf8');
console.log(`[patch-standalone] Patched dist/index.html for standalone file:/// & http:// (${scriptSrc})`);
