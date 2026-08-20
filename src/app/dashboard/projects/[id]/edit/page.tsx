import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { Card, CardContent } from '@/components/ui/card';
import ProjectForm from '@/components/dashboard/ProjectForm';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from('projects').select('title').eq('id', id).single();
  return { title: `Edit: ${data?.title ?? 'Project'}` };
}

export default async function EditProjectPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: project } = await supabase
    .from('projects')
    .select('*')
    .eq('id', id)
    .single();

  if (!project) notFound();

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-blue-900">Edit Project</h1>
        <p className="text-gray-500 text-sm mt-1">{project.title}</p>
      </div>

      <Card className="border border-gray-100">
        <CardContent className="p-6">
          <ProjectForm project={project} />
        </CardContent>
      </Card>
    </div>
  );
}
