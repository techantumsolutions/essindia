import { NextResponse } from 'next/server';
import { readFile } from 'fs/promises';
import { join, normalize } from 'path';
import { siteSettingsRepository } from '@/repositories/site-settings.repository';

export const dynamic = 'force-dynamic';

const FALLBACK_PATH = join(process.cwd(), 'public', 'favicon-default.ico');

function contentTypeFromUrl(url: string, fallback = 'image/x-icon') {
  const path = url.split('?')[0].toLowerCase();
  if (path.endsWith('.png')) return 'image/png';
  if (path.endsWith('.svg')) return 'image/svg+xml';
  if (path.endsWith('.webp')) return 'image/webp';
  if (path.endsWith('.gif')) return 'image/gif';
  if (path.endsWith('.jpg') || path.endsWith('.jpeg')) return 'image/jpeg';
  if (path.endsWith('.ico')) return 'image/x-icon';
  return fallback;
}

async function serveFallback() {
  const buffer = await readFile(FALLBACK_PATH);
  return imageResponse(buffer, 'image/x-icon');
}

function imageResponse(buffer: Buffer, contentType: string) {
  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      'Content-Type': contentType,
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  });
}

export async function GET() {
  try {
    const { faviconUrl } = await siteSettingsRepository.getSeoGlobals({ fresh: true });
    const url = faviconUrl?.trim();
    if (!url || url === '/favicon.ico' || url === '/api/favicon') return serveFallback();

    if (url.startsWith('/') && !url.startsWith('//') && !url.includes('..')) {
      const publicRoot = join(process.cwd(), 'public');
      const filePath = normalize(join(publicRoot, url.replace(/^\//, '')));
      if (filePath.startsWith(publicRoot)) {
        try {
          const buffer = await readFile(filePath);
          return imageResponse(buffer, contentTypeFromUrl(url));
        } catch {
          // Fall through to HTTP fetch for rewritten or proxied local paths.
        }
      }
    }

    const absolute =
      url.startsWith('http://') || url.startsWith('https://')
        ? url
        : url.startsWith('/')
          ? `http://127.0.0.1:5003${url}`
          : null;

    if (!absolute) return serveFallback();

    const res = await fetch(absolute, { cache: 'no-store' });
    if (!res.ok) return serveFallback();
    const buffer = Buffer.from(await res.arrayBuffer());
    return imageResponse(buffer, res.headers.get('content-type') || contentTypeFromUrl(url));
  } catch {
    try {
      return await serveFallback();
    } catch {
      return new NextResponse(null, { status: 404 });
    }
  }
}
