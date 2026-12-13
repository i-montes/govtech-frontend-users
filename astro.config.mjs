// @ts-check
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';

import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
 prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
 site:'https://govtech-frontend-users.i-montes.workers.dev',
 security:{csp:process.env.NODE_ENV==='production'?{
 directives:["default-src 'self'","connect-src 'self'","img-src 'self' data: blob: https://tile.openstreetmap.org","font-src 'self'","object-src 'none'","base-uri 'self'","form-action 'self'"],
 styleDirective:{resources:["'self'","'unsafe-inline'"]},
 }:false},
  adapter: cloudflare({ persistState: { path: process.env.LOCALAPPDATA + "/govtech-cf" } }),
  integrations: [react()],

  vite: {
    cacheDir: process.env.NODE_ENV === 'production' ? 'node_modules/.vite/veridia-build' : 'node_modules/.vite/veridia-dev',
    plugins: [tailwindcss()],
    optimizeDeps: { include: ['leaflet'] }
  }
});
