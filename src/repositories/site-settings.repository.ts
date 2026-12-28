import { db } from '@/lib/db';
import { siteSettings } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import { withCache, safeRedisDel } from '@/lib/redis';
import { randomUUID } from 'crypto';

export interface SeoGlobals {
  headerScripts: string;
  bodyScripts: string;
  footerScripts: string;
  robotsExtraDisallow: string[];
  preferWww: boolean;
  forceHttps: boolean;
  defaultHomePage?: string;
  faviconUrl: string;
  defaultOgImage: string;
}

export interface FormTypeSettings {
  thankYouUrl: string;
}

export interface FormSettings {
  contact: FormTypeSettings;
  cta: FormTypeSettings;
  services: string[];
}

export interface BlogAuthor {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  isActive?: boolean;
}

export interface BlogContactFormPreset {
  id: string;
  title: string;
  disclaimer: string;
  buttonText: string;
  points: string[];
  isActive?: boolean;
}

const DEFAULT_SEO_GLOBALS: SeoGlobals = {
  headerScripts: '',
  bodyScripts: '',
  footerScripts: '',
  robotsExtraDisallow: [],
  preferWww: false,
  forceHttps: true,
  defaultHomePage: '/',
  faviconUrl: '',
  defaultOgImage: '',
};

export function sanitizePublicMediaUrl(value?: string | null): string {
  const trimmed = (value || '').trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/') && !trimmed.startsWith('//') && !trimmed.includes('..')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') return trimmed;
  } catch {
    return '';
  }
  return '';
}

const DEFAULT_FORM_SETTINGS: FormSettings = {
  contact: { thankYouUrl: '/thank-you' },
  cta: { thankYouUrl: '/thank-you' },
  services: [],
};

const SEO_GLOBALS_KEY = 'seo_globals';
const FORM_SETTINGS_KEY = 'form_settings';
const BLOG_AUTHORS_KEY = 'blog_authors';
const BLOG_CONTACT_FORMS_KEY = 'blog_contact_forms';
const CACHE_KEY = 'site_settings:seo_globals';
const FORM_SETTINGS_CACHE_KEY = 'site_settings:form_settings';
const BLOG_AUTHORS_CACHE_KEY = 'site_settings:blog_authors';
const BLOG_CONTACT_FORMS_CACHE_KEY = 'site_settings:blog_contact_forms';

function normalizeServicesList(list?: unknown): string[] {
  if (!Array.isArray(list)) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of list) {
    if (typeof item !== 'string') continue;
    const trimmed = item.trim();
    if (!trimmed) continue;
    const key = trimmed.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(trimmed);
  }
  return result;
}

export class SiteSettingsRepository {
  async getSeoGlobals(options?: { fresh?: boolean }): Promise<SeoGlobals> {
    const load = async () => {
      const row = await db.query.siteSettings.findFirst({
        where: eq(siteSettings.key, SEO_GLOBALS_KEY),
      });
      if (!row?.value || typeof row.value !== 'object') return DEFAULT_SEO_GLOBALS;
      const merged = { ...DEFAULT_SEO_GLOBALS, ...(row.value as Partial<SeoGlobals>) };
      merged.faviconUrl = sanitizePublicMediaUrl(merged.faviconUrl);
      merged.defaultOgImage = sanitizePublicMediaUrl(merged.defaultOgImage);
      return merged;
    };

    try {
      if (options?.fresh) return await load();
      return await withCache(CACHE_KEY, load, 300);
    } catch {
      return DEFAULT_SEO_GLOBALS;
    }
  }

  async updateSeoGlobals(partial: Partial<SeoGlobals>): Promise<SeoGlobals> {
    const current = await this.getSeoGlobals();
    const next = { ...current, ...partial };
    if (partial.faviconUrl !== undefined) {
      next.faviconUrl = sanitizePublicMediaUrl(partial.faviconUrl);
    }
    if (partial.defaultOgImage !== undefined) {
      next.defaultOgImage = sanitizePublicMediaUrl(partial.defaultOgImage);
    }

    const existing = await db.query.siteSettings.findFirst({
      where: eq(siteSettings.key, SEO_GLOBALS_KEY),
    });

    if (existing) {
      await db
        .update(siteSettings)
        .set({ value: next, updatedAt: new Date() })
        .where(eq(siteSettings.id, existing.id));
    } else {
      await db.insert(siteSettings).values({ key: SEO_GLOBALS_KEY, value: next });
    }

    await safeRedisDel(CACHE_KEY);
    return next;
  }

  async getFormSettings(): Promise<FormSettings> {
    try {
      return await withCache(FORM_SETTINGS_CACHE_KEY, async () => {
        const row = await db.query.siteSettings.findFirst({
          where: eq(siteSettings.key, FORM_SETTINGS_KEY),
        });
        if (!row?.value || typeof row.value !== 'object') return DEFAULT_FORM_SETTINGS;
        const value = row.value as Partial<FormSettings>;
        return {
          contact: {
            thankYouUrl:
              value.contact?.thankYouUrl?.trim() || DEFAULT_FORM_SETTINGS.contact.thankYouUrl,
          },
          cta: {
            thankYouUrl: value.cta?.thankYouUrl?.trim() || DEFAULT_FORM_SETTINGS.cta.thankYouUrl,
          },
          services: normalizeServicesList(value.services),
        };
      }, 300);
    } catch {
      return DEFAULT_FORM_SETTINGS;
    }
  }

  async updateFormSettings(partial: {
    contact?: { thankYouUrl?: string };
    cta?: { thankYouUrl?: string };
    services?: string[];
  }): Promise<FormSettings> {
    const current = await this.getFormSettings();
    const next: FormSettings = {
      contact: {
        thankYouUrl:
          partial.contact?.thankYouUrl !== undefined
            ? partial.contact.thankYouUrl.trim()
            : current.contact.thankYouUrl,
      },
      cta: {
        thankYouUrl:
          partial.cta?.thankYouUrl !== undefined
            ? partial.cta.thankYouUrl.trim()
            : current.cta.thankYouUrl,
      },
      services:
        partial.services !== undefined
          ? normalizeServicesList(partial.services)
          : current.services,
    };

    const existing = await db.query.siteSettings.findFirst({
      where: eq(siteSettings.key, FORM_SETTINGS_KEY),
    });

    if (existing) {
      await db
        .update(siteSettings)
        .set({ value: next, updatedAt: new Date() })
        .where(eq(siteSettings.id, existing.id));
    } else {
      await db.insert(siteSettings).values({ key: FORM_SETTINGS_KEY, value: next });
    }

    await safeRedisDel(FORM_SETTINGS_CACHE_KEY);
    return next;
  }

  async getBlogAuthors(): Promise<BlogAuthor[]> {
    try {
      return await withCache(BLOG_AUTHORS_CACHE_KEY, async () => {
        const row = await db.query.siteSettings.findFirst({
          where: eq(siteSettings.key, BLOG_AUTHORS_KEY),
        });
        const list = (row?.value as { authors?: unknown } | null)?.authors;
        if (!Array.isArray(list)) return [];
        return list
          .filter((item): item is BlogAuthor => Boolean(item && typeof item === 'object' && typeof (item as BlogAuthor).name === 'string'))
          .map((item) => ({
            id: item.id || randomUUID(),
            name: item.name.trim(),
            role: (item.role || '').trim(),
            bio: (item.bio || '').trim(),
            avatar: (item.avatar || '').trim(),
            isActive: item.isActive !== false,
          }));
      }, 300);
    } catch {
      return [];
    }
  }

  async addBlogAuthor(input: Omit<BlogAuthor, 'id'>): Promise<BlogAuthor[]> {
    const current = await this.getBlogAuthors();
    const normalized: BlogAuthor = {
      id: randomUUID(),
      name: input.name.trim(),
      role: (input.role || '').trim(),
      bio: (input.bio || '').trim(),
      avatar: (input.avatar || '').trim(),
      isActive: true,
    };

    const alreadyExists = current.some(
      (a) =>
        a.name.trim().toLowerCase() === normalized.name.toLowerCase() &&
        a.role.trim().toLowerCase() === normalized.role.toLowerCase() &&
        a.bio.trim() === normalized.bio &&
        a.avatar.trim() === normalized.avatar
    );
    if (alreadyExists) {
      return current;
    }

    const next = [...current, normalized];
    const existing = await db.query.siteSettings.findFirst({
      where: eq(siteSettings.key, BLOG_AUTHORS_KEY),
    });

    if (existing) {
      await db
        .update(siteSettings)
        .set({ value: { authors: next }, updatedAt: new Date() })
        .where(eq(siteSettings.id, existing.id));
    } else {
      await db.insert(siteSettings).values({ key: BLOG_AUTHORS_KEY, value: { authors: next } });
    }

    await safeRedisDel(BLOG_AUTHORS_CACHE_KEY);
    return next;
  }

  async toggleBlogAuthor(id: string, isActive: boolean): Promise<BlogAuthor[]> {
    const current = await this.getBlogAuthors();
    const next = current.map((a) => (a.id === id ? { ...a, isActive } : a));

    const existing = await db.query.siteSettings.findFirst({
      where: eq(siteSettings.key, BLOG_AUTHORS_KEY),
    });

    if (existing) {
      await db
        .update(siteSettings)
        .set({ value: { authors: next }, updatedAt: new Date() })
        .where(eq(siteSettings.id, existing.id));
    } else {
      await db.insert(siteSettings).values({ key: BLOG_AUTHORS_KEY, value: { authors: next } });
    }

    await safeRedisDel(BLOG_AUTHORS_CACHE_KEY);
    return next;
  }

  async getBlogContactForms(): Promise<BlogContactFormPreset[]> {
    try {
      return await withCache(BLOG_CONTACT_FORMS_CACHE_KEY, async () => {
        const row = await db.query.siteSettings.findFirst({
          where: eq(siteSettings.key, BLOG_CONTACT_FORMS_KEY),
        });
        const list = (row?.value as { forms?: unknown } | null)?.forms;
        if (!Array.isArray(list)) return [];
        return list
          .filter(
            (item): item is BlogContactFormPreset =>
              Boolean(item && typeof item === 'object' && typeof (item as BlogContactFormPreset).title === 'string')
          )
          .map((item) => ({
            id: item.id || randomUUID(),
            title: item.title.trim(),
            disclaimer: (item.disclaimer || '').trim(),
            buttonText: (item.buttonText || '').trim(),
            points: Array.isArray(item.points) ? item.points.map((p) => String(p).trim()).filter(Boolean) : [],
            isActive: item.isActive !== false,
          }));
      }, 300);
    } catch {
      return [];
    }
  }

  async addBlogContactForm(input: Omit<BlogContactFormPreset, 'id'>): Promise<BlogContactFormPreset[]> {
    const current = await this.getBlogContactForms();
    const normalized: BlogContactFormPreset = {
      id: randomUUID(),
      title: input.title.trim(),
      disclaimer: (input.disclaimer || '').trim(),
      buttonText: (input.buttonText || '').trim(),
      points: Array.isArray(input.points) ? input.points.map((p) => String(p).trim()).filter(Boolean) : [],
      isActive: true,
    };

    const alreadyExists = current.some(
      (f) =>
        f.title.trim().toLowerCase() === normalized.title.toLowerCase() &&
        f.disclaimer.trim() === normalized.disclaimer &&
        f.buttonText.trim() === normalized.buttonText &&
        JSON.stringify(f.points) === JSON.stringify(normalized.points)
    );
    if (alreadyExists) {
      return current;
    }

    const next = [...current, normalized];
    const existing = await db.query.siteSettings.findFirst({
      where: eq(siteSettings.key, BLOG_CONTACT_FORMS_KEY),
    });

    if (existing) {
      await db
        .update(siteSettings)
        .set({ value: { forms: next }, updatedAt: new Date() })
        .where(eq(siteSettings.id, existing.id));
    } else {
      await db.insert(siteSettings).values({ key: BLOG_CONTACT_FORMS_KEY, value: { forms: next } });
    }

    await safeRedisDel(BLOG_CONTACT_FORMS_CACHE_KEY);
    return next;
  }

  async toggleBlogContactForm(id: string, isActive: boolean): Promise<BlogContactFormPreset[]> {
    const current = await this.getBlogContactForms();
    const next = current.map((f) => (f.id === id ? { ...f, isActive } : f));

    const existing = await db.query.siteSettings.findFirst({
      where: eq(siteSettings.key, BLOG_CONTACT_FORMS_KEY),
    });

    if (existing) {
      await db
        .update(siteSettings)
        .set({ value: { forms: next }, updatedAt: new Date() })
        .where(eq(siteSettings.id, existing.id));
    } else {
      await db.insert(siteSettings).values({ key: BLOG_CONTACT_FORMS_KEY, value: { forms: next } });
    }

    await safeRedisDel(BLOG_CONTACT_FORMS_CACHE_KEY);
    return next;
  }
}

export const siteSettingsRepository = new SiteSettingsRepository();
export { DEFAULT_FORM_SETTINGS };
