import type { Metadata } from 'next';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { FolderOpen, Globe, FileText, Star, Plus, ArrowRight } from 'lucide-react';
import StatsCard from '@/components/dashboard/StatsCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDate } from '@/lib/utils';

export const metadata: Metadata = { title: 'Overview' };

export default async function DashboardPage() {
  const supabase = await createClient();

  const [
    { count: totalProjects },
    { count: publishedCount },
    { count: draftCount },
    { count: featuredCount },
    { data: recentProjects },
  ] = await Promise.all([
    supabase.from('projects').select('*', { count: 'exact', head: true }),
    supabase.from('projects').select('*', { count: 'exact', head: true }).eq('status', 'published'),
    supabase.from('projects').select('*', { count: 'exact', head: true }).eq('status', 'draft'),
    supabase.from('projects').select('*', { count: 'exact', head: true }).eq('featured', true),
    supabase.from('projects').select('*').order('updated_at', { ascending: false }).limit(5),
  ]);

  return (
    <div className="space-y-8 max-w-6xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-blue-900">Dashboard Overview</h1>
          <p className="text-gray-500 text-sm mt-1">Kelola konten portofolio kamu di sini.</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2 rounded-full" asChild>
          <Link href="/dashboard/projects/new">
            <Plus className="w-4 h-4" /> Tambah Project
          </Link>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Projects"
          value={totalProjects ?? 0}
          icon={FolderOpen}
          colorClass="text-blue-600 bg-blue-50"
        />
        <StatsCard
          title="Published"
          value={publishedCount ?? 0}
          icon={Globe}
          colorClass="text-green-600 bg-green-50"
        />
        <StatsCard
          title="Draft"
          value={draftCount ?? 0}
          icon={FileText}
          colorClass="text-yellow-600 bg-yellow-50"
        />
        <StatsCard
          title="Featured"
          value={featuredCount ?? 0}
          icon={Star}
          colorClass="text-orange-600 bg-orange-50"
        />
      </div>

      {/* Recent Projects */}
      <Card className="border border-gray-100">
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <CardTitle className="text-base font-semibold text-gray-900">Project Terbaru</CardTitle>
          <Button variant="ghost" size="sm" className="text-blue-600 gap-1 hover:bg-blue-50" asChild>
            <Link href="/dashboard/projects">
              Lihat Semua <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          {(recentProjects ?? []).length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-400 mb-4">Belum ada project.</p>
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700" asChild>
                <Link href="/dashboard/projects/new">Buat Sekarang</Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {(recentProjects ?? []).map((p) => (
                <div
                  key={p.id}
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-blue-50/50 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                    <span className="text-blue-600 font-bold text-sm">{p.title.charAt(0)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate">{p.title}</p>
                    <p className="text-xs text-gray-400">{formatDate(p.updated_at)}</p>
                  </div>
                  <Badge
                    className={p.status === 'published'
                      ? 'bg-green-50 text-green-600 border-0'
                      : 'bg-gray-50 text-gray-500 border-0'
                    }
                  >
                    {p.status}
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-blue-600"
                    asChild
                  >
                    <Link href={`/dashboard/projects/${p.id}/edit`}>Edit</Link>
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
