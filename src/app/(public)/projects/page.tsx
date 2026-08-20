import type { Metadata } from 'next';
import { createClient } from '@/lib/supabase/server';
import ProjectsClient from './ProjectsClient';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Semua project dan karya yang pernah saya buat — web app, API, dan lainnya.',
};

export const revalidate = 60;

export default async function ProjectsPage() {
  const supabase = await createClient();
  const { data: projects } = await supabase
    .from('projects')
    .select('*')
    .eq('status', 'published')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });

  const allTechs = Array.from(
    new Set((projects ?? []).flatMap((p) => p.tech_stack ?? []))
  ).sort();

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12 text-center">
          <span className="text-blue-500 font-semibold text-sm uppercase tracking-wider">Portfolio</span>
          <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mt-2 mb-4">
            Semua Project
          </h1>
          <p className="text-gray-500 max-w-xl mx-auto">
            Kumpulan project yang pernah saya kerjakan — mulai dari web app, API, hingga tools developer.
          </p>
        </div>

        <ProjectsClient projects={projects ?? []} allTechs={allTechs} />
      </div>
    </div>
  );
}
