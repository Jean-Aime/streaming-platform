import { cp, mkdir, rm, writeFile } from 'fs/promises';
import { existsSync } from 'fs';

async function build() {
  console.log('📦 Preparing Cloudflare Pages deployment...');

  // Clean .cloudflare directory
  if (existsSync('.cloudflare')) {
    await rm('.cloudflare', { recursive: true, force: true });
  }

  // Create structure
  await mkdir('.cloudflare', { recursive: true });
  await mkdir('.cloudflare/_worker.js', { recursive: true });
  await mkdir('.cloudflare/functions', { recursive: true });

  // Copy client build (static assets)
  console.log('📁 Copying client assets...');
  await cp('dist/client', '.cloudflare', { recursive: true });

  // Copy server build to _worker.js directory
  console.log('⚙️  Copying server bundle...');
  await cp('dist/server', '.cloudflare/_worker.js', { recursive: true });

  // Create Cloudflare Pages Function handler
  console.log('🔧 Creating Pages Function...');
  const functionCode = `export async function onRequest(context) {
  const server = await import('../_worker.js/server.js');
  return server.default.fetch(context.request, context.env, context);
}`;
  
  await writeFile('.cloudflare/functions/[[path]].js', functionCode);

  // Create _routes.json for proper routing
  const routesConfig = {
    version: 1,
    include: ["/*"],
    exclude: ["/assets/*"]
  };
  
  await writeFile('.cloudflare/_routes.json', JSON.stringify(routesConfig, null, 2));

  console.log('✅ Build complete!');
  console.log('🚀 Deploy with: wrangler pages deploy .cloudflare --project-name=streaming-platform-reba');
}

build().catch(console.error);
