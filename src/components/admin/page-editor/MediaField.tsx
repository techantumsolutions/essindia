'use client';

import React from 'react';
import { ImageIcon, X, FolderOpen, Upload, FileText } from 'lucide-react';
import { humanLabel } from './field-utils';
import { toast } from 'sonner';
import { MediaPickerModal, type TabType } from './MediaPickerModal';
import {
  detectMediaKind,
  getMediaAccept,
  getMediaCategory,
  getMediaDisclaimer,
  getMediaTabs,
  getMediaUploadLimitBytes,
  getMediaUploadLimitLabel,
  getMediaUploadLimitMb,
  isMimeAllowedForCategory,
} from '@/lib/cms/media';
import { UniversalMediaRenderer } from '@/components/ui/UniversalMediaRenderer';

interface MediaFieldProps {
  fieldKey: string;
  label?: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
  sectionType?: string;
  accept?: string;
  skipOptimize?: boolean;
}

export function MediaField({ fieldKey, label, value, onChange, hint, sectionType, accept, skipOptimize }: MediaFieldProps) {
  const [showPreview, setShowPreview] = React.useState(true);
  const [isUploading, setIsUploading] = React.useState(false);
  const [isPickerOpen, setIsPickerOpen] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const category = getMediaCategory(fieldKey, sectionType);
    const kind = detectMediaKind(file.name, file.type);
    const maxSizeMb = getMediaUploadLimitMb(kind);
    if (file.size > getMediaUploadLimitBytes(kind)) {
      toast.error(`File size exceeds the ${maxSizeMb}MB limit.`);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    const allowed =
      category === 'pdf'
        ? kind === 'pdf'
        : category === 'icon'
          ? kind === 'image' || kind === 'gif'
          : kind === 'image' || kind === 'gif' || kind === 'video';
    if (!allowed && !isMimeAllowedForCategory(file.type, category)) {
      toast.error('This file type is not supported for this field.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('mediaCategory', category);
      if (skipOptimize) formData.append('skipOptimize', 'true');
      const res = await fetch('/api/admin/media', { method: 'POST', body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');
      onChange(data.url);
      setShowPreview(true);
      toast.success('File uploaded successfully');
    } catch (err: any) {
      toast.error(err.message || 'Failed to upload file');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const mediaCategory = getMediaCategory(fieldKey, sectionType);
  const isPdfField = mediaCategory === 'pdf';
  const isPdfFile = Boolean(value && detectMediaKind(value) === 'pdf') || isPdfField;

  const allowedTabs = React.useMemo((): TabType[] => getMediaTabs(mediaCategory), [mediaCategory]);
  const acceptString = React.useMemo(() => getMediaAccept(mediaCategory), [mediaCategory]);
  const fileAccept = accept || acceptString;

  return (
    <div className="space-y-2">
      <label className="text-xs font-semibold text-slate-500">{label || humanLabel(fieldKey, { sectionType })}</label>
      <div className="flex items-start gap-3">
        {value && showPreview ? (
          <div className="relative group shrink-0">
            {isPdfFile && detectMediaKind(value) === 'pdf' ? (
              <div className="w-20 h-20 rounded-xl border border-slate-200 bg-slate-50 flex flex-col items-center justify-center text-slate-500">
                <FileText className="w-8 h-8 mb-1" />
                <span className="text-[9px] uppercase font-bold text-slate-400">PDF</span>
              </div>
            ) : (
              <UniversalMediaRenderer
                src={value}
                alt=""
                className="w-20 h-20 rounded-xl object-cover border border-slate-200 bg-slate-50"
                objectFit="cover"
                controls={false}
                muted
                onError={() => setShowPreview(false)}
              />
            )}
            <button
              type="button"
              onClick={() => onChange('')}
              className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-rose-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ) : (
          <div className="w-20 h-20 rounded-xl border-2 border-dashed border-slate-200 flex items-center justify-center bg-slate-50 shrink-0">
            {isPdfField ? <FileText className="w-6 h-6 text-slate-300" /> : <ImageIcon className="w-6 h-6 text-slate-300" />}
          </div>
        )}
        <div className="flex-1 space-y-2">
          <div className="flex gap-2">
            <input
              type="text"
              value={value}
              onChange={(e) => {
                onChange(e.target.value);
                setShowPreview(true);
              }}
              placeholder="Enter file URL or path..."
              className="flex-1 bg-slate-50 rounded-xl px-4 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-[#4B2A63]/10 border border-transparent focus:border-[#4B2A63]/20"
            />
          </div>
          <div className="flex gap-2 text-xs">
            <button
              type="button"
              disabled={isUploading}
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-1.5 px-3 py-1.5 font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors disabled:opacity-50"
            >
              {isUploading ? <Upload className="w-3.5 h-3.5 animate-bounce" /> : <Upload className="w-3.5 h-3.5" />}
              {isUploading ? 'Uploading...' : 'Upload File'}
            </button>
            <button
              type="button"
              onClick={() => setIsPickerOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 font-medium text-[#4B2A63] bg-[#4B2A63]/10 hover:bg-[#4B2A63]/20 rounded-lg transition-colors"
            >
              <FolderOpen className="w-3.5 h-3.5" />
              Browse Library
            </button>
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              accept={fileAccept}
              onChange={handleUpload}
            />
          </div>
          <p className="text-[10px] text-slate-400">
            Paste media URL or click "Upload" to upload from your device.
            <span className="block mt-1 text-rose-500 font-medium">
              * Disclaimer: Max upload size is {getMediaUploadLimitLabel(mediaCategory)}. Supports {getMediaDisclaimer(mediaCategory)}.
            </span>
            {hint && (
              <span className="block mt-1 text-[#4B2A63] font-medium">
                {hint}
              </span>
            )}
          </p>
        </div>
      </div>

      <MediaPickerModal
        isOpen={isPickerOpen}
        onClose={() => setIsPickerOpen(false)}
        allowedTabs={allowedTabs}
        onSelect={(url) => {
          onChange(url);
          setShowPreview(true);
          setIsPickerOpen(false);
        }}
      />
    </div>
  );
}
