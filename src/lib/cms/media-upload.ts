import { detectMediaKind, getMediaExtension, getMediaUploadLimitBytes, type MediaKind } from '@/lib/cms/media';

const BLOCKED_EXTENSIONS = new Set([
  'exe', 'dll', 'bat', 'cmd', 'com', 'msi', 'scr', 'js', 'mjs', 'cjs', 'html', 'htm',
  'php', 'phtml', 'asp', 'aspx', 'jsp', 'sh', 'cgi', 'wasm', 'jar', 'apk', 'iso',
  'vbs', 'ps1', 'hta', 'wsf',
]);

const KIND_EXTENSIONS: Record<Exclude<MediaKind, 'unknown'>, Set<string>> = {
  image: new Set(['jpg', 'jpeg', 'png', 'webp', 'avif', 'svg', 'ico', 'bmp', 'tif', 'tiff']),
  gif: new Set(['gif']),
  video: new Set(['mp4', 'webm', 'mov', 'ogg', 'ogv', 'm4v']),
  pdf: new Set(['pdf']),
};

function startsWithBytes(buffer: Buffer, bytes: number[]): boolean {
  if (buffer.length < bytes.length) return false;
  return bytes.every((value, index) => buffer[index] === value);
}

function ascii(buffer: Buffer, start: number, length: number): string {
  return buffer.subarray(start, start + length).toString('ascii');
}

function hasFtyp(buffer: Buffer): boolean {
  return buffer.length >= 12 && ascii(buffer, 4, 4) === 'ftyp';
}

function looksLikeSvg(buffer: Buffer): boolean {
  const text = buffer.subarray(0, Math.min(buffer.length, 2048)).toString('utf8').trim().toLowerCase();
  return text.startsWith('<svg') || text.startsWith('<?xml') || text.includes('<svg');
}

export function detectKindFromSignature(buffer: Buffer, filename = ''): MediaKind | 'executable' | 'unknown' {
  if (startsWithBytes(buffer, [0x4d, 0x5a]) || startsWithBytes(buffer, [0x7f, 0x45, 0x4c, 0x46])) {
    return 'executable';
  }
  if (startsWithBytes(buffer, [0xff, 0xd8, 0xff])) return 'image';
  if (startsWithBytes(buffer, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return 'image';
  if (ascii(buffer, 0, 6) === 'GIF87a' || ascii(buffer, 0, 6) === 'GIF89a') return 'gif';
  if (ascii(buffer, 0, 4) === 'RIFF' && ascii(buffer, 8, 4) === 'WEBP') return 'image';
  if (startsWithBytes(buffer, [0x00, 0x00, 0x01, 0x00]) || startsWithBytes(buffer, [0x00, 0x00, 0x02, 0x00])) return 'image';
  if (ascii(buffer, 0, 2) === 'BM') return 'image';
  if (ascii(buffer, 0, 4) === 'II*\0' || ascii(buffer, 0, 4) === 'MM\0*') return 'image';
  if (ascii(buffer, 0, 4) === '%PDF') return 'pdf';
  if (startsWithBytes(buffer, [0x1a, 0x45, 0xdf, 0xa3])) return 'video';
  if (ascii(buffer, 0, 4) === 'OggS') return 'video';
  if (hasFtyp(buffer)) {
    const brand = ascii(buffer, 8, 4).toLowerCase();
    if (brand.includes('avif') || brand.includes('avis')) return 'image';
    return 'video';
  }
  if (looksLikeSvg(buffer) || getMediaExtension(filename) === 'svg') {
    return looksLikeSvg(buffer) ? 'image' : 'unknown';
  }
  if (buffer.length >= 8 && (ascii(buffer, 4, 4) === 'moov' || ascii(buffer, 4, 4) === 'mdat' || ascii(buffer, 4, 4) === 'wide')) {
    return 'video';
  }
  return 'unknown';
}

export function sanitizeSvgBuffer(buffer: Buffer): Buffer {
  let svg = buffer.toString('utf8');
  svg = svg.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '');
  svg = svg.replace(/<foreignObject[\s\S]*?>[\s\S]*?<\/foreignObject>/gi, '');
  svg = svg.replace(/<\/?(iframe|embed|object|link|meta)[^>]*>/gi, '');
  svg = svg.replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '');
  svg = svg.replace(/(href|xlink:href|src)\s*=\s*("|')\s*javascript:[\s\S]*?\2/gi, '$1=$2#$2');
  svg = svg.replace(/javascript:/gi, '');
  return Buffer.from(svg, 'utf8');
}

export function validateUploadedMedia(options: {
  buffer: Buffer;
  filename: string;
  mimeType: string;
}): { ok: true; kind: MediaKind; mimeType: string; buffer: Buffer } | { ok: false; error: string } {
  const { filename, mimeType } = options;
  let { buffer } = options;
  const ext = getMediaExtension(filename);

  if (!ext || BLOCKED_EXTENSIONS.has(ext)) {
    return { ok: false, error: 'This file type is not allowed' };
  }

  const declaredKind = detectMediaKind(filename, mimeType);
  if (declaredKind === 'unknown') {
    return { ok: false, error: 'Unsupported media type' };
  }

  if (!KIND_EXTENSIONS[declaredKind].has(ext)) {
    return { ok: false, error: 'File extension does not match the media type' };
  }

  const signatureKind = detectKindFromSignature(buffer, filename);
  if (signatureKind === 'executable') {
    return { ok: false, error: 'Executable files are not allowed' };
  }
  if (signatureKind === 'unknown') {
    return { ok: false, error: 'File content does not match a supported media type' };
  }
  if (signatureKind !== declaredKind && !(declaredKind === 'image' && signatureKind === 'gif')) {
    return { ok: false, error: 'File content does not match the declared media type' };
  }

  const limit = getMediaUploadLimitBytes(declaredKind === 'gif' ? 'gif' : declaredKind);
  if (buffer.length > limit) {
    return { ok: false, error: `File size exceeds the ${Math.round(limit / (1024 * 1024))}MB limit` };
  }

  let nextMime = mimeType;
  if (ext === 'svg' || mimeType === 'image/svg+xml') {
    buffer = sanitizeSvgBuffer(buffer);
    if (!looksLikeSvg(buffer) || /<script/i.test(buffer.toString('utf8'))) {
      return { ok: false, error: 'SVG file could not be sanitized' };
    }
    nextMime = 'image/svg+xml';
  }

  return { ok: true, kind: declaredKind, mimeType: nextMime, buffer };
}
