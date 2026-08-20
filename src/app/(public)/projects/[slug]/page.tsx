import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { createClient, createStaticClient } from '@/lib/supabase/server';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, ArrowRight, ExternalLink, Calendar } from 'lucide-react';
import { GithubIcon } from '@/components/icons/BrandIcons';
import { formatDate } from '@/lib/utils';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const supabase = createStaticClient();
  const { data } = await supabase
    .from('projects')
    .select('slug')
    .eq('status', 'published');
  return (data ?? []).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from('projects').select('title,description,thumbnail_url').eq('slug', slug).single();
  if (!data) return { title: 'Project Not Found' };
  return {
    title: data.title,
    description: data.description,
    openGraph: {
      title: data.title,
      description: data.description,
      images: data.thumbnail_url ? [data.thumbnail_url] : [],
    },
  };
}

export const revalidate = 60;

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const supabase = await createClient();

  const [{ data: project }, { data: allProjects }] = await Promise.all([
    supabase
      .from('projects')
      .select('*, project_images(*)')
      .eq('slug', slug)
      .eq('status', 'published')
      .single(),
    supabase
      .from('projects')
      .select('id, slug, title')
      .eq('status', 'published')
      .order('sort_order', { ascending: true }),
  ]);

  if (!project) notFound();

  const currentIdx = (allProjects ?? []).findIndex((p) => p.slug === slug);
  const prevProject = currentIdx > 0 ? allProjects![currentIdx - 1] : null;
  const nextProject = allProjects && currentIdx < allProjects.length - 1 ? allProjects[currentIdx + 1] : null;

  return (
    <div className="pt-24 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        {/* Back */}
        <Button variant="ghost" className="mb-8 gap-2 text-blue-600 hover:bg-blue-50" asChild>
          <Link href="/projects">
            <ArrowLeft className="w-4 h-4" /> Kembali ke Projects
          </Link>
        </Button>

        {/* Hero */}
        {project.thumbnail_url && (
          <div className="relative w-full h-64 md:h-96 rounded-2xl overflow-hidden mb-8 shadow-lg">
            <Image
              src={project.thumbnail_url}
              alt={project.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">{project.title}</h1>
        {project.description && (
          <p className="text-lg text-gray-500 mb-6">{project.description}</p>
        )}

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <div className="flex items-center gap-1.5 text-sm text-gray-500">
            <Calendar className="w-4 h-4" />
            {formatDate(project.created_at)}
          </div>
          {project.live_url && (
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white gap-2 rounded-full" asChild>
              <a href={project.live_url} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-3.5 h-3.5" /> Live Demo
              </a>
            </Button>
          )}
          {project.source_url && (
            <Button size="sm" variant="outline" className="gap-2 rounded-full border-blue-200" asChild>
              <a href={project.source_url} target="_blank" rel="noopener noreferrer">
                <GithubIcon className="w-3.5 h-3.5" /> Source Code
              </a>
            </Button>
          )}
        </div>

        {/* Tech Stack */}
        {project.tech_stack && project.tech_stack.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tech_stack.map((tech: string) => (
              <Badge key={tech} className="bg-blue-50 text-blue-700 border border-blue-100 hover:bg-blue-100">
                {tech}
              </Badge>
            ))}
          </div>
        )}

        <Separator className="mb-8" />

        {/* Content */}
        {project.content && (
          <div className="prose prose-blue max-w-none mb-12 text-gray-700">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {project.content}
            </ReactMarkdown>
          </div>
        )}

        {/* Gallery */}
        {project.project_images && project.project_images.length > 0 && (
          <div className="mb-12">
            <h2 className="text-xl font-bold text-blue-900 mb-4">Galeri</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.project_images
                .sort((a: { sort_order: number }, b: { sort_order: number }) => a.sort_order - b.sort_order)
                .map((img: { id: string; image_url: string; caption: string }) => (
                  <div key={img.id} className="relative rounded-xl overflow-hidden border border-blue-50">
                    <Image
                      src={img.image_url}
                      alt={img.caption || 'Gallery image'}
                      width={600}
                      height={400}
                      className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
                    />
                    {img.caption && (
                      <p className="text-xs text-gray-500 p-2">{img.caption}</p>
                    )}
                  </div>
                ))}
            </div>
          </div>
        )}

        <Separator className="mb-8" />

        {/* Navigation */}
        <div className="flex justify-between gap-4">
          {prevProject ? (
            <Button variant="outline" className="gap-2 border-blue-200 hover:bg-blue-50" asChild>
              <Link href={`/projects/${prevProject.slug}`}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:block">{prevProject.title}</span>
              </Link>
            </Button>
          ) : <div />}

          {nextProject ? (
            <Button variant="outline" className="gap-2 border-blue-200 hover:bg-blue-50" asChild>
              <Link href={`/projects/${nextProject.slug}`}>
                <span className="hidden sm:block">{nextProject.title}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          ) : <div />}
        </div>
      </div>
    </div>
  );
}
