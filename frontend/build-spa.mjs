import { cp, mkdir, rm, writeFile } from 'fs/promises';
import { existsSync } from 'fs';

async function build() {
  console.log('📦 Building SPA for Cloudflare Pages...');

  // Clean .cloudflare directory
  if (existsSync('.cloudflare')) {
    try {
      await rm('.cloudflare', { recursive: true, force: true, maxRetries: 3, retryDelay: 100 });
    } catch (err) {
      console.log('⚠️  Warning: Could not fully clean, continuing...');
    }
  }

  // Create output directory
  await mkdir('.cloudflare', { recursive: true });

  // Copy client build only (SPA mode)
  console.log('📁 Copying client assets...');
  await cp('dist/client', '.cloudflare', { recursive: true, force: true });

  // Create a proper index.html with asset links
  console.log('📄 Creating index.html...');
  const indexHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Streaming Platform</title>
  <link rel="stylesheet" href="/assets/styles-CDEkraw-.css">
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/assets/index-CJBfbrJb.js"></script>
</body>
</html>`;
  
  await writeFile('.cloudflare/index.html', indexHtml);

  // Create _routes.json for SPA routing
  const routesConfig = {
    version: 1,
    include: ["/*"],
    exclude: ["/assets/*"]
  };
  
  await writeFile('.cloudflare/_routes.json', JSON.stringify(routesConfig, null, 2));

  // Create _redirects for SPA
  const redirects = `/* /index.html 200`;
  await writeFile('.cloudflare/_redirects', redirects);

  console.log('✅ SPA build complete!');
  console.log('🚀 Deploy with: wrangler pages deploy .cloudflare --project-name=streaming-platform-reba');
}

build().catch(console.error);
