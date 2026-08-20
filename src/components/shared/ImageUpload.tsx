'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { Upload, X, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { createClient } from '@/lib/supabase/client';

interface ImageUploadProps {
  bucket: 'avatars' | 'projects';
  value?: string;
  onChange: (url: string) => void;
  className?: string;
  label?: string;
}

export default function ImageUpload({
  bucket,
  value,
  onChange,
  className,
  label = 'Upload Gambar',
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File) {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Ukuran file maksimal 5MB');
      return;
    }
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      toast.error('Format yang diizinkan: JPEG, PNG, WebP');
      return;
    }

    setUploading(true);
    try {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Unauthorized');

      const ext = file.name.split('.').pop();
      const fileName = `${user.id}/${Date.now()}.${ext}`;

      const { error } = await supabase.storage.from(bucket).upload(fileName, file, {
        cacheControl: '3600',
        upsert: true,
      });
      if (error) throw error;

      const { data } = supabase.storage.from(bucket).getPublicUrl(fileName);
      onChange(data.publicUrl);
      toast.success('Gambar berhasil diupload!');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal upload gambar';
      toast.error(msg);
    } finally {
      setUploading(false);
    }
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  return (
    <div className={cn('space-y-2', className)}>
      {value ? (
        <div className="relative group rounded-xl overflow-hidden border border-blue-100">
          <Image
            src={value}
            alt="Preview"
            width={400}
            height={200}
            className="w-full h-48 object-cover"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
            <Button
              type="button"
              variant="destructive"
              size="sm"
              className="gap-1"
              onClick={() => onChange('')}
            >
              <X className="w-3 h-3" /> Hapus
            </Button>
          </div>
        </div>
      ) : (
        <div
          className={cn(
            'border-2 border-dashed border-blue-200 rounded-xl p-8 text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50/50 transition-all',
            uploading && 'opacity-50 cursor-not-allowed'
          )}
          onClick={() => !uploading && inputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
        >
          {uploading ? (
            <Loader2 className="w-8 h-8 text-blue-400 animate-spin mx-auto mb-2" />
          ) : (
            <Upload className="w-8 h-8 text-blue-400 mx-auto mb-2" />
          )}
          <p className="text-sm text-gray-600 font-medium">
            {uploading ? 'Mengupload...' : label}
          </p>
          <p className="text-xs text-gray-400 mt-1">
            JPEG, PNG, WebP — maks 5MB. Drag & drop atau klik.
          </p>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
      />
    </div>
  );
}
