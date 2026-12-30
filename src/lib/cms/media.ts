export type MediaKind = 'image' | 'gif' | 'video' | 'pdf' | 'unknown';
export type MediaCategory = 'general' | 'hero' | 'carousel' | 'icon' | 'pdf';
export type MediaTab = 'images' | 'videos' | 'gifs' | 'pdfs';

const IMAGE_EXTENSIONS = new Set(['jpg', 'jpeg', 'png', 'webp', 'avif', 'svg', 'ico', 'bmp', 'tif', 'tiff']);
const VIDEO_EXTENSIONS = new Set(['mp4', 'webm', 'mov', 'ogg', 'ogv', 'm4v']);
const PDF_EXTENSIONS = new Set(['pdf']);

const IMAGE_MIME = /^(image\/(jpeg|jpg|png|webp|avif|svg\+xml|x-icon|vnd\.microsoft\.icon|bmp|tiff))$/i;
const VIDEO_MIME = /^video\/(mp4|webm|quicktime|ogg|x-m4v)$/i;

export function stripMediaUrl(url: string): string {
  const trimmed = String(url || '').trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed, 'https://media.local');
    return parsed.pathname || trimmed.split('?')[0].split('#')[0];
  } catch {
    return trimmed.split('?')[0].split('#')[0];
  }
}

export function getMediaExtension(url: string): string {
  const path = stripMediaUrl(url);
  const match = path.toLowerCase().match(/\.([a-z0-9]+)$/);
  return match?.[1] || '';
}

export function detectMediaKind(url?: string | null, mimeType?: string | null): MediaKind {
  const mime = String(mimeType || '').trim().toLowerCase();
  if (mime === 'image/gif') return 'gif';
  if (mime.startsWith('video/') || VIDEO_MIME.test(mime)) return 'video';
  if (mime === 'application/pdf') return 'pdf';
  if (mime.startsWith('image/') || IMAGE_MIME.test(mime)) return 'image';

  const ext = getMediaExtension(String(url || ''));
  if (ext === 'gif') return 'gif';
  if (VIDEO_EXTENSIONS.has(ext)) return 'video';
  if (PDF_EXTENSIONS.has(ext)) return 'pdf';
  if (IMAGE_EXTENSIONS.has(ext)) return 'image';

  const raw = String(url || '').toLowerCase();
  if (raw.includes('video')) return 'video';
  return url ? 'image' : 'unknown';
}

export function getMediaCategory(fieldKey?: string, sectionType?: string): MediaCategory {
  const key = String(fieldKey || '').toLowerCase();
  const type = String(sectionType || '').toLowerCase();

  if (key.includes('pdf') || key.includes('document')) return 'pdf';

  if (
    type === 'landing2-carousel' ||
    type === 'landing1-showcase' ||
    type === 'landing1-works' ||
    key.includes('carousel') ||
    key.includes('slide')
  ) {
    return 'carousel';
  }

  if (
    key.includes('icon') ||
    key.includes('avatar') ||
    key.includes('favicon') ||
    key.includes('logo') ||
    key.includes('ogimage') ||
    key.includes('og-image') ||
    key.includes('twitter') ||
    key === 'profile-avatar'
  ) {
    return 'icon';
  }

  if (
    key.includes('hero') ||
    key.includes('banner') ||
    key.includes('bgimage') ||
    key.includes('background') ||
    type.endsWith('-hero') ||
    type === 'hero'
  ) {
    return 'hero';
  }

  return 'general';
}

export function getMediaTabs(category: MediaCategory): MediaTab[] {
  if (category === 'pdf') return ['pdfs'];
  if (category === 'icon') return ['images', 'gifs'];
  if (category === 'carousel') return ['images', 'videos', 'gifs'];
  return ['images', 'gifs', 'videos'];
}

export function getMediaAccept(category: MediaCategory): string {
  if (category === 'pdf') return '.pdf,application/pdf';
  if (category === 'icon') return 'image/jpeg,image/png,image/webp,image/avif,image/gif,image/svg+xml,image/x-icon,.jpg,.jpeg,.png,.webp,.avif,.gif,.svg,.ico';
  if (category === 'carousel') return 'image/jpeg,image/png,image/webp,image/avif,image/gif,image/svg+xml,video/mp4,video/webm,video/quicktime,.jpg,.jpeg,.png,.webp,.avif,.gif,.svg,.mp4,.webm,.mov';
  return 'image/jpeg,image/png,image/webp,image/avif,image/gif,image/svg+xml,video/mp4,video/webm,video/quicktime,.jpg,.jpeg,.png,.webp,.avif,.gif,.svg,.mp4,.webm,.mov';
}

export function getMediaDisclaimer(category: MediaCategory): string {
  if (category === 'pdf') return 'PDFs';
  if (category === 'icon') return 'images, GIFs';
  if (category === 'carousel') return 'images, GIFs, videos';
  return 'images, GIFs, videos';
}

export function isMimeAllowedForCategory(mimeType: string, category: MediaCategory): boolean {
  const mime = String(mimeType || '').toLowerCase();
  const kind = detectMediaKind('', mime);
  if (category === 'pdf') return kind === 'pdf' || mime === 'application/pdf';
  if (category === 'icon') return kind === 'image' || kind === 'gif';
  return kind === 'image' || kind === 'gif' || kind === 'video';
}

export function isUploadMimeAllowed(mimeType: string, filename = ''): boolean {
  const kind = detectMediaKind(filename, mimeType);
  return kind === 'image' || kind === 'gif' || kind === 'video' || kind === 'pdf';
}

const DEFAULT_VIDEO_UPLOAD_MB = 50;
const IMAGE_UPLOAD_MB = 3;
const GIF_UPLOAD_MB = 3;
const PDF_UPLOAD_MB = 5;

function readConfiguredVideoUploadMb(): number {
  const raw =
    (typeof process !== 'undefined' &&
      (process.env.NEXT_PUBLIC_MEDIA_VIDEO_MAX_MB || process.env.MEDIA_VIDEO_MAX_MB)) ||
    '';
  const parsed = Number(raw);
  if (Number.isFinite(parsed) && parsed > 0) return parsed;
  return DEFAULT_VIDEO_UPLOAD_MB;
}

export function getMediaUploadLimitMb(kind: MediaKind): number {
  if (kind === 'video') return readConfiguredVideoUploadMb();
  if (kind === 'pdf') return PDF_UPLOAD_MB;
  if (kind === 'gif') return GIF_UPLOAD_MB;
  return IMAGE_UPLOAD_MB;
}

export function getMediaUploadLimitBytes(kind: MediaKind): number {
  return getMediaUploadLimitMb(kind) * 1024 * 1024;
}

export function getMediaUploadLimitLabel(category: MediaCategory): string {
  if (category === 'pdf') return `${PDF_UPLOAD_MB}MB`;
  if (category === 'icon') return `${IMAGE_UPLOAD_MB}MB`;
  return `${IMAGE_UPLOAD_MB}MB for images/GIFs, ${readConfiguredVideoUploadMb()}MB for videos`;
}
