import type { Metadata } from 'next';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import ProjectTable from '@/components/dashboard/ProjectTable';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

export const metadata: Metadata = { title: 'Projects' };

export default async function DashboardProjectsPage() {
  const supabase = await createClient();
  const { data: projects } = await supabase
    .from('projects')
    .select('*')
    .order('updated_at', { ascending: false });

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-blue-900">Manage Projects</h1>
          <p className="text-gray-500 text-sm mt-1">{projects?.length ?? 0} project total</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2 rounded-full" asChild>
          <Link href="/dashboard/projects/new">
            <Plus className="w-4 h-4" /> Tambah Project
          </Link>
        </Button>
      </div>

      <ProjectTable projects={projects ?? []} />
    </div>
  );
}
