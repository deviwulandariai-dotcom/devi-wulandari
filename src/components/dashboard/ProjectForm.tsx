'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { X, Plus, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import ImageUpload from '@/components/shared/ImageUpload';
import { toast } from 'sonner';
import { createProject, updateProject } from '@/lib/actions';
import { Project } from '@/lib/types';
import { generateSlug } from '@/lib/utils';

const schema = z.object({
  title: z.string().min(1, 'Judul wajib diisi'),
  slug: z.string().min(1, 'Slug wajib diisi').regex(/^[a-z0-9-]+$/, 'Slug hanya boleh huruf kecil, angka, dan tanda -'),
  description: z.string().optional(),
  content: z.string().optional(),
  live_url: z.string().url('URL tidak valid').optional().or(z.literal('')),
  source_url: z.string().url('URL tidak valid').optional().or(z.literal('')),
  status: z.enum(['draft', 'published']),
  featured: z.boolean(),
});

type FormValues = z.infer<typeof schema>;

interface ProjectFormProps {
  project?: Project;
}

export default function ProjectForm({ project }: ProjectFormProps) {
  const isEditing = !!project;
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [thumbnailUrl, setThumbnailUrl] = useState(project?.thumbnail_url ?? '');
  const [techStack, setTechStack] = useState<string[]>(project?.tech_stack ?? []);
  const [techInput, setTechInput] = useState('');

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: project?.title ?? '',
      slug: project?.slug ?? '',
      description: project?.description ?? '',
      content: project?.content ?? '',
      live_url: project?.live_url ?? '',
      source_url: project?.source_url ?? '',
      status: (project?.status as 'draft' | 'published') ?? 'draft',
      featured: project?.featured ?? false,
    },
  });

  const titleValue = watch('title');

  function handleAutoSlug() {
    if (!isEditing && titleValue) {
      setValue('slug', generateSlug(titleValue));
    }
  }

  function addTech() {
    const trimmed = techInput.trim();
    if (trimmed && !techStack.includes(trimmed)) {
      setTechStack((prev) => [...prev, trimmed]);
      setTechInput('');
    }
  }

  function removeTech(tech: string) {
    setTechStack((prev) => prev.filter((t) => t !== tech));
  }

  function onSubmit(values: FormValues) {
    startTransition(async () => {
      const formData = new FormData();
      Object.entries(values).forEach(([key, val]) => {
        formData.append(key, String(val));
      });
      formData.append('thumbnail_url', thumbnailUrl);
      formData.append('tech_stack', JSON.stringify(techStack));

      const result = isEditing
        ? await updateProject(project!.id, formData)
        : await createProject(formData);

      if (result?.error) {
        toast.error(result.error);
      }
    });
  }

  return (
    <form id="project-form" onSubmit={handleSubmit(onSubmit)}>
      <Tabs defaultValue="basic" className="space-y-6">
        <TabsList className="bg-blue-50 border border-blue-100">
          <TabsTrigger value="basic" className="data-[state=active]:bg-white data-[state=active]:text-blue-700">
            Info Dasar
          </TabsTrigger>
          <TabsTrigger value="content" className="data-[state=active]:bg-white data-[state=active]:text-blue-700">
            Konten
          </TabsTrigger>
          <TabsTrigger value="media" className="data-[state=active]:bg-white data-[state=active]:text-blue-700">
            Media
          </TabsTrigger>
          <TabsTrigger value="settings" className="data-[state=active]:bg-white data-[state=active]:text-blue-700">
            Pengaturan
          </TabsTrigger>
        </TabsList>

        {/* Basic Info */}
        <TabsContent value="basic" className="space-y-5">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Judul Project *</Label>
            <Input
              id="title"
              {...register('title')}
              placeholder="Nama project kamu"
              onBlur={handleAutoSlug}
              className={errors.title ? 'border-red-400' : ''}
            />
            {errors.title && <p className="text-xs text-red-500">{errors.title.message}</p>}
          </div>

          {/* Slug */}
          <div className="space-y-2">
            <Label htmlFor="slug">Slug (URL) *</Label>
            <div className="flex gap-2">
              <Input
                id="slug"
                {...register('slug')}
                placeholder="nama-project"
                className={errors.slug ? 'border-red-400 font-mono' : 'font-mono'}
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAutoSlug}
                className="shrink-0"
              >
                Auto
              </Button>
            </div>
            {errors.slug && <p className="text-xs text-red-500">{errors.slug.message}</p>}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Deskripsi Singkat</Label>
            <Textarea
              id="description"
              {...register('description')}
              placeholder="Penjelasan singkat tentang project ini..."
              rows={3}
            />
          </div>

          {/* Tech Stack */}
          <div className="space-y-2">
            <Label>Tech Stack</Label>
            <div className="flex gap-2">
              <Input
                id="tech-input"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                placeholder="Tambah teknologi (Enter)"
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addTech(); } }}
              />
              <Button type="button" variant="outline" size="icon" onClick={addTech}>
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            {techStack.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {techStack.map((tech) => (
                  <Badge key={tech} className="bg-blue-50 text-blue-700 border border-blue-100 gap-1 pr-1">
                    {tech}
                    <button
                      type="button"
                      onClick={() => removeTech(tech)}
                      className="hover:text-red-500"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* URLs */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="live_url">Live Demo URL</Label>
              <Input id="live_url" {...register('live_url')} placeholder="https://..." />
              {errors.live_url && <p className="text-xs text-red-500">{errors.live_url.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="source_url">Source Code URL</Label>
              <Input id="source_url" {...register('source_url')} placeholder="https://github.com/..." />
              {errors.source_url && <p className="text-xs text-red-500">{errors.source_url.message}</p>}
            </div>
          </div>
        </TabsContent>

        {/* Content */}
        <TabsContent value="content" className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="content">Konten (Markdown)</Label>
            <Textarea
              id="content"
              {...register('content')}
              placeholder="## Tentang Project ini&#10;&#10;Tulis deskripsi lengkap dalam Markdown..."
              rows={20}
              className="font-mono text-sm"
            />
          </div>
        </TabsContent>

        {/* Media */}
        <TabsContent value="media" className="space-y-4">
          <div className="space-y-2">
            <Label>Thumbnail</Label>
            <ImageUpload
              bucket="projects"
              value={thumbnailUrl}
              onChange={setThumbnailUrl}
              label="Upload Thumbnail Project"
            />
            {thumbnailUrl && (
              <Input
                value={thumbnailUrl}
                onChange={(e) => setThumbnailUrl(e.target.value)}
                placeholder="atau paste URL gambar..."
                className="font-mono text-sm"
              />
            )}
          </div>
          {!thumbnailUrl && (
            <div className="space-y-2">
              <Label>Atau masukkan URL thumbnail</Label>
              <Input
                value={thumbnailUrl}
                onChange={(e) => setThumbnailUrl(e.target.value)}
                placeholder="https://..."
              />
            </div>
          )}
        </TabsContent>

        {/* Settings */}
        <TabsContent value="settings" className="space-y-5">
          {/* Status */}
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select
              defaultValue={watch('status')}
              onValueChange={(val) => setValue('status', val as 'draft' | 'published')}
            >
              <SelectTrigger id="status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="published">Published</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Featured */}
          <div className="flex items-center justify-between p-4 border border-blue-100 rounded-xl bg-blue-50/30">
            <div>
              <Label htmlFor="featured" className="text-base font-medium">Featured</Label>
              <p className="text-sm text-gray-500 mt-0.5">Tampilkan di homepage sebagai project unggulan</p>
            </div>
            <Switch
              id="featured"
              checked={watch('featured')}
              onCheckedChange={(val) => setValue('featured', val)}
            />
          </div>
        </TabsContent>
      </Tabs>

      {/* Submit */}
      <div className="flex gap-3 mt-8 pt-6 border-t border-gray-100">
        <Button
          type="button"
          variant="outline"
          className="border-gray-200"
          onClick={() => router.push('/dashboard/projects')}
        >
          Batal
        </Button>
        <Button
          id="project-form-submit"
          type="submit"
          disabled={isPending}
          className="bg-blue-600 hover:bg-blue-700 text-white gap-2"
        >
          {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
          {isEditing ? 'Simpan Perubahan' : 'Tambah Project'}
        </Button>
      </div>
    </form>
  );
}
