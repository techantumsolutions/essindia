'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Loader2, User } from 'lucide-react';
import { toast } from 'sonner';
import { ToggleSwitch } from '@/components/admin/page-editor/ToggleSwitch';

interface SavedAuthor {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  isActive?: boolean;
}

export default function AdminBlogAuthorsPage() {
  const [authors, setAuthors] = React.useState<SavedAuthor[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    async function fetchAuthors() {
      try {
        const res = await fetch('/api/admin/blogs/authors');
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data?.authors)) {
            setAuthors(data.authors);
          }
        }
      } catch (err) {
        console.error('Failed to load saved blog authors', err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchAuthors();
  }, []);

  const handleToggleAuthor = async (id: string, isActive: boolean) => {
    const prev = authors;
    setAuthors((curr) => curr.map((a) => (a.id === id ? { ...a, isActive } : a)));
    try {
      const res = await fetch('/api/admin/blogs/authors', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, isActive }),
      });
      if (!res.ok) throw new Error('Failed to update author status');
      const data = await res.json();
      if (Array.isArray(data?.authors)) {
        setAuthors(data.authors);
      }
      toast.success(isActive ? 'Author enabled for blog dropdown' : 'Author disabled from blog dropdown');
    } catch (err: any) {
      setAuthors(prev);
      toast.error(err.message || 'Failed to update author status');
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
              <User className="w-5 h-5 text-[#4B2A63]" />
              Saved Authors
            </h1>
            <p className="text-xs text-slate-400">
              All authors saved from the Author Card tab for reuse when creating blogs.
            </p>
          </div>
          <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
            {authors.length} {authors.length === 1 ? 'Author' : 'Authors'}
          </span>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="w-8 h-8 text-[#4B2A63] animate-spin" />
          </div>
        ) : authors.length === 0 ? (
          <div className="bg-slate-50 rounded-2xl p-10 text-center border border-dashed border-slate-200">
            <User className="w-10 h-10 text-slate-200 mx-auto mb-3" />
            <p className="text-slate-400 font-medium text-sm">No saved authors yet</p>
            <p className="text-xs text-slate-300 mt-1">
              Save an author from the Author Card tab while creating or editing a blog post.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 text-xs font-black uppercase tracking-wider">
                  <th className="py-3 px-2">Image</th>
                  <th className="py-3 px-2">Author Name</th>
                  <th className="py-3 px-2">Role</th>
                  <th className="py-3 px-2 text-right">Dropdown Status</th>
                </tr>
              </thead>
              <tbody>
                {authors.map((author) => (
                  <tr
                    key={author.id}
                    className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors text-sm font-medium"
                  >
                    <td className="py-3.5 px-2 w-20">
                      <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-200 border border-slate-200 flex items-center justify-center">
                        {author.avatar ? (
                          <img
                            src={author.avatar}
                            alt={author.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <User className="w-5 h-5 text-slate-400" />
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-2 font-bold text-slate-800">
                      {author.name}
                    </td>
                    <td className="py-3.5 px-2 text-slate-600 text-xs font-semibold">
                      {author.role || '—'}
                    </td>
                    <td className="py-3.5 px-2 w-40">
                      <ToggleSwitch
                        fieldKey={`author-${author.id}`}
                        label={author.isActive !== false ? 'Enabled' : 'Disabled'}
                        value={author.isActive !== false}
                        onChange={(val) => handleToggleAuthor(author.id, val)}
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
