'use client';

import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { uploadImage } from '@/lib/storage';
import { Upload, Trash2, Copy, Check, Loader2, Image as ImageIcon } from 'lucide-react';

interface MediaImage {
  id: string | null;
  name: string;
  url: string;
  size: number;
  created_at: string | null;
}

export default function AdminMediaPage() {
  const [images, setImages] = useState<MediaImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchImages = async (showLoading = false) => {
    if (showLoading) {
      setLoading(true);
    }
    setError(null);
    try {
      const { data, error: listError } = await supabase.storage
        .from('dyfi-media')
        .list('uploads', { limit: 100, sortBy: { column: 'created_at', order: 'desc' } });

      if (listError) {
        setError(listError.message);
        setImages([]);
      } else {
        const imageList = data ? data.map((file) => {
          const { data: publicUrlData } = supabase.storage
            .from('dyfi-media')
            .getPublicUrl(`uploads/${file.name}`);
          return {
            id: file.id,
            name: file.name,
            url: publicUrlData.publicUrl,
            size: file.metadata?.size || 0,
            created_at: file.created_at,
          };
        }) : [];
        setImages(imageList);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    Promise.resolve().then(() => {
      fetchImages();
    });
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setError(null);
    
    let uploadedCount = 0;
    for (let i = 0; i < files.length; i++) {
      const res = await uploadImage(files[i]);
      if (res.url) {
        uploadedCount++;
      } else {
        setError(res.error || 'Failed to upload one or more files.');
      }
    }

    setUploading(false);
    if (uploadedCount > 0) {
      fetchImages();
    }
  };

  const handleDelete = async (name: string) => {
    if (!confirm('Are you sure you want to delete this media file permanently? Any content referencing this URL will show a broken image.')) return;
    setLoading(true);
    const { error: deleteError } = await supabase.storage
      .from('dyfi-media')
      .remove([`uploads/${name}`]);

    if (deleteError) {
      alert(`Error deleting file: ${deleteError.message}`);
    }
    fetchImages();
  };

  const copyToClipboard = (url: string, id: string | null) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-xl">
      {/* Header */}
      <div className="flex justify-between items-center flex-wrap gap-md">
        <div>
          <h1 className="font-display text-headline-lg font-black text-on-surface">
            Media Library
          </h1>
          <p className="text-on-surface-variant dark:text-gray-400 font-mono text-xs uppercase">
            Upload, reuse, and organize assets in Supabase Storage
          </p>
        </div>

        <label className="bg-primary text-white font-mono text-xs uppercase tracking-wider font-bold px-md py-xs rounded-lg hover:bg-primary/90 transition-all active:scale-95 flex items-center gap-xs cursor-pointer select-none">
          {uploading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" /> Uploading...
            </>
          ) : (
            <>
              <Upload className="w-4 h-4" /> Upload Images
            </>
          )}
          <input type="file" accept="image/*" multiple onChange={handleUpload} className="hidden" disabled={uploading} />
        </label>
      </div>

      {error && (
        <div className="p-md rounded-lg bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 text-red-800 dark:text-red-300 text-xs font-mono">
          <strong>Supabase Storage Notice:</strong> {error}. Make sure you have created a public bucket named &apos;dyfi-media&apos; in Supabase.
        </div>
      )}

      {/* Grid of Images */}
      {loading && !uploading ? (
        <div className="flex justify-center py-xl">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
        </div>
      ) : images.length === 0 ? (
        <div className="text-center py-xl bg-white dark:bg-surface-container-low rounded-xl border border-outline-variant/30 flex flex-col items-center justify-center p-lg gap-xs">
          <ImageIcon className="w-12 h-12 text-on-surface-variant/40" />
          <p className="text-on-surface-variant font-bold text-sm">No media files found</p>
          <p className="text-xs text-on-surface-variant/80">Upload some images to start building your media gallery.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-md">
          {images.map((img) => (
            <div
              key={img.id}
              className="bg-white dark:bg-surface-container-low rounded-xl border border-outline-variant/30 overflow-hidden group hover:shadow-md transition-shadow relative flex flex-col justify-between"
            >
              {/* Thumbnail */}
              <div className="h-32 bg-gray-50 dark:bg-black relative overflow-hidden flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.url} alt={img.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>

              {/* Info & Actions */}
              <div className="p-sm bg-surface-container-low dark:bg-surface-container-low border-t border-outline-variant/20 flex flex-col gap-xs">
                <p className="font-mono text-[9px] text-on-surface-variant truncate" title={img.name}>
                  {img.name}
                </p>
                <div className="flex items-center justify-between mt-xs">
                  <span className="font-mono text-[9px] text-on-surface-variant">
                    {(img.size / 1024).toFixed(1)} KB
                  </span>
                  
                  <div className="flex gap-xs">
                    <button
                      onClick={() => copyToClipboard(img.url, img.id)}
                      className="p-xs text-on-surface hover:text-primary transition-colors border border-outline-variant/30 rounded bg-white dark:bg-black"
                      title="Copy URL"
                    >
                      {copiedId === img.id ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      onClick={() => handleDelete(img.name)}
                      className="p-xs text-red-600 hover:text-red-800 transition-colors border border-outline-variant/30 rounded bg-white dark:bg-black"
                      title="Delete Image"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
