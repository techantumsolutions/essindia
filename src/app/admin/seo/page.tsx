'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import Link from 'next/link';
import { MediaField } from '@/components/admin/page-editor/MediaField';

interface SeoRow {
  pageId: string;
  pageTitle: string;
  fullPath: string;
  status: string;
  seoTitle: string | null;
  seoDescription: string | null;
  ogImage: string | null;
  canonicalUrl: string | null;
  noIndex: boolean | null;
}

export default function SeoManagerPage() {
  const [rows, setRows] = React.useState<SeoRow[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [editing, setEditing] = React.useState<string | null>(null);
  const [form, setForm] = React.useState({
    title: '',
    description: '',
    ogImage: '',
    canonicalUrl: '',
    noIndex: false,
  });
  const [globals, setGlobals] = React.useState({
    headerScripts: '',
    bodyScripts: '',
    footerScripts: '',
    robotsExtraDisallow: '' as string,
    faviconUrl: '',
    defaultOgImage: '',
  });
  const [savingGlobals, setSavingGlobals] = React.useState(false);
  const [globalsLoaded, setGlobalsLoaded] = React.useState(false);

  const applyGlobals = (data: any) => {
    setGlobals({
      headerScripts: data.headerScripts || '',
      bodyScripts: data.bodyScripts || '',
      footerScripts: data.footerScripts || '',
      robotsExtraDisallow: Array.isArray(data.robotsExtraDisallow)
        ? data.robotsExtraDisallow.join('\n')
        : '',
      faviconUrl: data.faviconUrl || '',
      defaultOgImage: data.defaultOgImage || '',
    });
  };

  React.useEffect(() => {
    fetch('/api/admin/seo')
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setRows(data);
      })
      .finally(() => setIsLoading(false));

    fetch('/api/admin/site-settings')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) applyGlobals(data);
      })
      .catch(() => {})
      .finally(() => setGlobalsLoaded(true));
  }, []);

  const startEdit = (row: SeoRow) => {
    setEditing(row.pageId);
    setForm({
      title: row.seoTitle || '',
      description: row.seoDescription || '',
      ogImage: row.ogImage || '',
      canonicalUrl: row.canonicalUrl || '',
      noIndex: row.noIndex || false,
    });
  };

  const save = async (pageId: string) => {
    const res = await fetch('/api/admin/seo', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pageId, seo: form }),
    });
    if (res.ok) {
      toast.success('SEO updated');
      setEditing(null);
      const data = await fetch('/api/admin/seo').then((r) => r.json());
      if (Array.isArray(data)) setRows(data);
    } else {
      toast.error('Failed to save SEO');
    }
  };

  const saveGlobals = async () => {
    if (!globalsLoaded) {
      toast.error('SEO settings are still loading');
      return;
    }
    setSavingGlobals(true);
    try {
      const res = await fetch('/api/admin/site-settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          headerScripts: globals.headerScripts,
          bodyScripts: globals.bodyScripts,
          footerScripts: globals.footerScripts,
          robotsExtraDisallow: globals.robotsExtraDisallow
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
          faviconUrl: globals.faviconUrl,
          defaultOgImage: globals.defaultOgImage,
        }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data) {
        applyGlobals(data);
        toast.success('Global SEO settings saved');
      } else {
        toast.error('Failed to save global settings');
      }
    } finally {
      setSavingGlobals(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
      <div>
        <h1 className="font-semibold text-slate-900 flex items-center gap-2">
          <Globe className="w-4 h-4 text-[#4B2A63]" />
          SEO Manager
        </h1>
        <p className="text-slate-500">Manage meta titles, descriptions, indexing, favicon, and the default share image.</p>
      </div>

      <div className="admin-compact-card p-4 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-slate-700">Favicon & Default OG Image</p>
            <p className="text-[11px] text-slate-400">
              Upload a site favicon and a default Open Graph image used when a page has no OG image of its own.
            </p>
          </div>
          <Button size="xs" onClick={saveGlobals} disabled={savingGlobals || !globalsLoaded}>
            <Save className="w-3.5 h-3.5" /> {savingGlobals ? 'Saving…' : 'Save'}
          </Button>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <MediaField
            fieldKey="favicon"
            label="Favicon"
            value={globals.faviconUrl}
            onChange={(val) => setGlobals((prev) => ({ ...prev, faviconUrl: val }))}
            accept=".ico,.png,.svg,.jpg,.jpeg,.webp,image/x-icon,image/png,image/svg+xml,image/jpeg,image/webp"
            skipOptimize
            hint="Recommended: square ICO, PNG, or SVG. This appears in browser tabs and bookmarks."
          />
          <MediaField
            fieldKey="seo-og-image"
            label="Default OG Image"
            value={globals.defaultOgImage}
            onChange={(val) => setGlobals((prev) => ({ ...prev, defaultOgImage: val }))}
            hint="Recommended size: 1200×630. Used for social shares when a page has no OG image."
          />
        </div>
      </div>

      <div className="admin-compact-card overflow-hidden">
        <div className="bg-slate-50/60 px-4 py-2 grid grid-cols-12 gap-2 text-[10px] font-semibold text-slate-500 uppercase tracking-[0.06em] border-b border-slate-200">
          <div className="col-span-4">Page</div>
          <div className="col-span-3">Meta Title</div>
          <div className="col-span-3">Description</div>
          <div className="col-span-2 text-right">Actions</div>
        </div>
        {isLoading ? (
          <p className="p-12 text-center text-xs text-slate-400">Loading...</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {rows.map((row) => (
              <div
                key={row.pageId}
                className="px-4 py-2 grid grid-cols-12 gap-2 items-start hover:bg-slate-50/80 transition-colors"
              >
                <div className="col-span-4 min-w-0">
                  <p className="text-xs font-semibold text-slate-900 truncate">{row.pageTitle}</p>
                  <p className="text-[10px] font-mono text-slate-400 truncate">{row.fullPath}</p>
                  <span className="text-[9px] font-bold uppercase text-slate-300">{row.status}</span>
                </div>
                {editing === row.pageId ? (
                  <>
                    <input
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      className="col-span-3 bg-slate-50 rounded-md px-2.5 py-1.5 text-xs outline-none border border-slate-200 focus:border-[#4B2A63]/40"
                      placeholder="Meta title"
                    />
                    <textarea
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      className="col-span-3 bg-slate-50 rounded-md px-2.5 py-1.5 text-xs outline-none min-h-[52px] border border-slate-200 focus:border-[#4B2A63]/40"
                      placeholder="Meta description"
                    />
                    <div className="col-span-2 flex justify-end gap-1.5">
                      <Button size="xs" onClick={() => save(row.pageId)}>
                        <Save /> Save
                      </Button>
                      <Button size="xs" variant="ghost" onClick={() => setEditing(null)}>
                        Cancel
                      </Button>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="col-span-3 text-[11px] text-slate-600 truncate">{row.seoTitle || '—'}</p>
                    <p className="col-span-3 text-[11px] text-slate-400 line-clamp-2">{row.seoDescription || '—'}</p>
                    <div className="col-span-2 flex justify-end gap-1">
                      <Button size="xs" variant="outline" onClick={() => startEdit(row)}>
                        Edit SEO
                      </Button>
                      <Link href={`/admin/pages/${row.pageId}`}>
                        <Button size="xs" variant="outline">
                          Page
                        </Button>
                      </Link>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="admin-compact-card p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-slate-700">Global Scripts & Robots</p>
            <p className="text-[11px] text-slate-400">
              Apply site-wide header/body/footer scripts and extra robots.txt disallow paths.
            </p>
          </div>
          <Button size="xs" onClick={saveGlobals} disabled={savingGlobals || !globalsLoaded}>
            <Save className="w-3.5 h-3.5" /> {savingGlobals ? 'Saving…' : 'Save Globals'}
          </Button>
        </div>
        <div>
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">Global Header Scripts (&lt;head&gt;)</label>
          <textarea
            className="w-full bg-slate-50 rounded-md px-2.5 py-2 text-xs font-mono border border-slate-200 outline-none min-h-[64px]"
            placeholder="Global header scripts (e.g. GTM head script)"
            value={globals.headerScripts}
            onChange={(e) => setGlobals({ ...globals, headerScripts: e.target.value })}
          />
        </div>
        <div>
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">Global Body Scripts (&lt;body&gt;)</label>
          <textarea
            className="w-full bg-slate-50 rounded-md px-2.5 py-2 text-xs font-mono border border-slate-200 outline-none min-h-[64px]"
            placeholder="Global body scripts (e.g. GTM noscript body tag)"
            value={globals.bodyScripts}
            onChange={(e) => setGlobals({ ...globals, bodyScripts: e.target.value })}
          />
        </div>
        <div>
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">Global Footer Scripts</label>
          <textarea
            className="w-full bg-slate-50 rounded-md px-2.5 py-2 text-xs font-mono border border-slate-200 outline-none min-h-[64px]"
            placeholder="Global footer scripts (e.g. Chat widgets, Analytics)"
            value={globals.footerScripts}
            onChange={(e) => setGlobals({ ...globals, footerScripts: e.target.value })}
          />
        </div>
        <div>
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">Extra Robots.txt Disallow Paths</label>
          <textarea
            className="w-full bg-slate-50 rounded-md px-2.5 py-2 text-xs font-mono border border-slate-200 outline-none min-h-[56px]"
            placeholder="Extra robots disallow paths (one per line), e.g. /private/"
            value={globals.robotsExtraDisallow}
            onChange={(e) => setGlobals({ ...globals, robotsExtraDisallow: e.target.value })}
          />
        </div>
      </div>
    </motion.div>
  );
}
