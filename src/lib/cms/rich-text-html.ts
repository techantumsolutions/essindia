/**
 * Rich-text HTML helpers for the TipTap CMS editor.
 *
 * TipTap stores extra Enter presses as empty paragraphs. Those serialize as
 * `<p></p>` by default, which collapse to zero height on the public site.
 * The editor's supported visible equivalent is `<p><br></p>`.
 */

const EMPTY_PARAGRAPH_INNER =
  /^(?:\s|&nbsp;|&#160;|&#xA0;|\u00a0|<br\b[^>]*>)*$/i;

const EMPTY_PARAGRAPH_BLOCK =
  /<p(\s[^>]*)?>((?:\s|&nbsp;|&#160;|&#xA0;|\u00a0|<br\b[^>]*>)*)<\/p>/gi;

const LOOKS_LIKE_HTML = /<\/?[a-z][\s\S]*>/i;

export function looksLikeHtml(value: string): boolean {
  return LOOKS_LIKE_HTML.test(value);
}

/** Convert empty TipTap paragraphs into visible `<p><br></p>` without collapsing runs. */
export function preserveEmptyParagraphs(html: string): string {
  if (!html) return html;
  return html.replace(EMPTY_PARAGRAPH_BLOCK, (match, attrs = '', inner = '') => {
    if (!EMPTY_PARAGRAPH_INNER.test(inner)) return match;
    return `<p${attrs || ''}><br></p>`;
  });
}

/**
 * Sanitize CMS rich text while keeping meaningful empty paragraphs.
 * Strips executable markup only; formatting tags from the editor are preserved.
 */
export function sanitizeRichTextHtml(html: string): string {
  if (!html) return html;

  const withoutExecutableMarkup = html
    .replace(/<script\b[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/\s(href|src)\s*=\s*(['"])\s*javascript:[\s\S]*?\2/gi, ' $1=$2#$2');

  return preserveEmptyParagraphs(withoutExecutableMarkup);
}

export function isEmptyEditorHtml(html: string, text = ''): boolean {
  if (text.replace(/\u00a0/g, ' ').trim()) return false;
  if (!html || html === '<p></p>' || html === '<p><br></p>' || html === '<p><br/></p>') {
    return true;
  }
  const withoutEmptyParagraphs = html.replace(EMPTY_PARAGRAPH_BLOCK, '').trim();
  return withoutEmptyParagraphs === '';
}

/** Walk CMS JSON and preserve empty paragraphs in HTML string fields. */
export function normalizeRichTextInJson<T>(value: T): T {
  if (typeof value === 'string') {
    return (looksLikeHtml(value) ? preserveEmptyParagraphs(value) : value) as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => normalizeRichTextInJson(item)) as T;
  }
  if (value && typeof value === 'object') {
    const result: Record<string, unknown> = {};
    for (const [key, nested] of Object.entries(value as Record<string, unknown>)) {
      result[key] = normalizeRichTextInJson(nested);
    }
    return result as T;
  }
  return value;
}
