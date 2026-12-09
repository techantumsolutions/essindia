'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, FileText, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { ToggleSwitch } from '@/components/admin/page-editor/ToggleSwitch';

interface SavedContactForm {
  id: string;
  title: string;
  disclaimer: string;
  buttonText: string;
  points: string[];
  isActive?: boolean;
}

export default function AdminBlogContactFormsPage() {
  const [forms, setForms] = React.useState<SavedContactForm[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    async function fetchForms() {
      try {
        const res = await fetch('/api/admin/blogs/contact-forms');
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data?.forms)) {
            setForms(data.forms);
          }
        }
      } catch (err) {
        console.error('Failed to load saved blog contact forms', err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchForms();
  }, []);

  const handleToggleForm = async (id: string, isActive: boolean) => {
    const prev = forms;
    setForms((curr) => curr.map((f) => (f.id === id ? { ...f, isActive } : f)));
    try {
      const res = await fetch('/api/admin/blogs/contact-forms', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, isActive }),
      });
      if (!res.ok) throw new Error('Failed to update contact form status');
      const data = await res.json();
      if (Array.isArray(data?.forms)) {
        setForms(data.forms);
      }
      toast.success(isActive ? 'Contact form enabled for blog dropdown' : 'Contact form disabled from blog dropdown');
    } catch (err: any) {
      setForms(prev);
      toast.error(err.message || 'Failed to update contact form status');
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto py-2">
      <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-6 shadow-sm">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="space-y-1">
            <Link
              href="/admin/blogs"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#4B2A63] transition-colors mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Blogs
            </Link>
            <h1 className="font-bold text-slate-900 text-lg flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#4B2A63]" />
              Saved Blog Contact Forms
            </h1>
            <p className="text-xs text-slate-400">
              All contact form presets saved from the Blog Contact Form tab for reuse when creating blogs.
            </p>
          </div>
          <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
            {forms.length} {forms.length === 1 ? 'Form' : 'Forms'}
          </span>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="w-8 h-8 text-[#4B2A63] animate-spin" />
          </div>
        ) : forms.length === 0 ? (
          <div className="bg-slate-50 rounded-2xl p-10 text-center border border-dashed border-slate-200">
            <FileText className="w-10 h-10 text-slate-200 mx-auto mb-3" />
            <p className="text-slate-400 font-medium text-sm">No saved contact forms yet</p>
            <p className="text-xs text-slate-300 mt-1">
              Save a contact form from the Blog Contact Form tab while creating or editing a blog post.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 text-xs font-black uppercase tracking-wider">
                  <th className="py-3 px-2">Form Heading</th>
                  <th className="py-3 px-2">Form Content</th>
                  <th className="py-3 px-2">Button Text</th>
                  <th className="py-3 px-2">Points</th>
                  <th className="py-3 px-2 text-right">Dropdown Status</th>
                </tr>
              </thead>
              <tbody>
                {forms.map((form) => (
                  <tr
                    key={form.id}
                    className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors text-sm font-medium align-top"
                  >
                    <td className="py-3.5 px-2 font-bold text-slate-800 max-w-[220px]">
                      {form.title}
                    </td>
                    <td className="py-3.5 px-2 text-slate-600 text-xs max-w-[300px]">
                      {form.disclaimer || '—'}
                    </td>
                    <td className="py-3.5 px-2 text-slate-700 text-xs font-semibold whitespace-nowrap">
                      {form.buttonText || '—'}
                    </td>
                    <td className="py-3.5 px-2 text-slate-600 text-xs">
                      {form.points && form.points.length > 0 ? (
                        <ul className="list-disc list-inside space-y-0.5">
                          {form.points.map((pt, idx) => (
                            <li key={idx}>{pt}</li>
                          ))}
                        </ul>
                      ) : (
                        '—'
                      )}
                    </td>
                    <td className="py-3.5 px-2 w-40">
                      <ToggleSwitch
                        fieldKey={`contact-form-${form.id}`}
                        label={form.isActive !== false ? 'Enabled' : 'Disabled'}
                        value={form.isActive !== false}
                        onChange={(val) => handleToggleForm(form.id, val)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
