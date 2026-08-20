'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import ImageUpload from '@/components/shared/ImageUpload';
import { toast } from 'sonner';
import { updateProfile } from '@/lib/actions';
import { Profile } from '@/lib/types';

const schema = z.object({
  full_name: z.string().min(1, 'Nama wajib diisi'),
  headline: z.string().optional(),
  bio: z.string().optional(),
  email: z.string().email('Email tidak valid').optional().or(z.literal('')),
  github_url: z.string().url('URL tidak valid').optional().or(z.literal('')),
  linkedin_url: z.string().url('URL tidak valid').optional().or(z.literal('')),
  website_url: z.string().url('URL tidak valid').optional().or(z.literal('')),
  resume_url: z.string().url('URL tidak valid').optional().or(z.literal('')),
});

type FormValues = z.infer<typeof schema>;

interface ProfileFormProps {
  profile: Profile;
}

export default function ProfileForm({ profile }: ProfileFormProps) {
  const [avatarUrl, setAvatarUrl] = useState(profile.avatar_url ?? '');
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      full_name: profile.full_name ?? '',
      headline: profile.headline ?? '',
      bio: profile.bio ?? '',
      email: profile.email ?? '',
      github_url: profile.github_url ?? '',
      linkedin_url: profile.linkedin_url ?? '',
      website_url: profile.website_url ?? '',
      resume_url: profile.resume_url ?? '',
    },
  });

  function onSubmit(values: FormValues) {
    startTransition(async () => {
      const formData = new FormData();
      Object.entries(values).forEach(([key, val]) => {
        formData.append(key, val ?? '');
      });
      formData.append('avatar_url', avatarUrl);

      const result = await updateProfile(formData);
      if (result?.error) {
        toast.error(result.error);
      } else {
        toast.success('Profil berhasil disimpan!');
      }
    });
  }

  return (
    <form id="profile-form" onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Avatar */}
      <div className="space-y-3">
        <Label>Foto Profil</Label>
        <ImageUpload
          bucket="avatars"
          value={avatarUrl}
          onChange={setAvatarUrl}
          label="Upload Foto Profil"
          className="max-w-sm"
        />
      </div>

      <Separator />

      {/* Personal Info */}
      <div className="space-y-5">
        <h3 className="font-semibold text-gray-900">Informasi Pribadi</h3>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="full_name">Nama Lengkap *</Label>
            <Input id="full_name" {...register('full_name')} className={errors.full_name ? 'border-red-400' : ''} />
            {errors.full_name && <p className="text-xs text-red-500">{errors.full_name.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="headline">Headline</Label>
            <Input id="headline" {...register('headline')} placeholder="Full-Stack Developer" />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="bio">Bio</Label>
          <Textarea
            id="bio"
            {...register('bio')}
            placeholder="Ceritakan sedikit tentang dirimu..."
            rows={4}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email Kontak</Label>
          <Input id="email" type="email" {...register('email')} placeholder="kamu@email.com" />
          {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
        </div>
      </div>

      <Separator />

      {/* Social Links */}
      <div className="space-y-5">
        <h3 className="font-semibold text-gray-900">Tautan Sosial</h3>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="github_url">GitHub</Label>
            <Input id="github_url" {...register('github_url')} placeholder="https://github.com/..." />
            {errors.github_url && <p className="text-xs text-red-500">{errors.github_url.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="linkedin_url">LinkedIn</Label>
            <Input id="linkedin_url" {...register('linkedin_url')} placeholder="https://linkedin.com/in/..." />
            {errors.linkedin_url && <p className="text-xs text-red-500">{errors.linkedin_url.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="website_url">Website Lain</Label>
            <Input id="website_url" {...register('website_url')} placeholder="https://..." />
            {errors.website_url && <p className="text-xs text-red-500">{errors.website_url.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="resume_url">Resume/CV URL</Label>
            <Input id="resume_url" {...register('resume_url')} placeholder="https://..." />
            {errors.resume_url && <p className="text-xs text-red-500">{errors.resume_url.message}</p>}
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-100">
        <Button
          id="profile-submit"
          type="submit"
          disabled={isPending}
          className="bg-blue-600 hover:bg-blue-700 text-white gap-2"
        >
          {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          {isPending ? 'Menyimpan...' : 'Simpan Profil'}
        </Button>
      </div>
    </form>
  );
}
