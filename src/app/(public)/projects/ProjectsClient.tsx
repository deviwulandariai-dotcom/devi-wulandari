'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Search, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import ProjectGrid from '@/components/public/ProjectGrid';
import { Project } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ProjectsClientProps {
  projects: Project[];
  allTechs: string[];
}

export default function ProjectsClient({ projects, allTechs }: ProjectsClientProps) {
  const [search, setSearch] = useState('');
  const [selectedTech, setSelectedTech] = useState<string | null>(null);

  const filtered = projects.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description?.toLowerCase().includes(search.toLowerCase());
    const matchTech = !selectedTech || p.tech_stack?.includes(selectedTech);
    return matchSearch && matchTech;
  });

  return (
    <div>
      {/* Search + Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-10">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            id="project-search"
            placeholder="Cari project..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 border-blue-100 focus-visible:ring-blue-400"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant={selectedTech === null ? 'default' : 'outline'}
            size="sm"
            className={cn(
              'rounded-full',
              selectedTech === null ? 'bg-blue-600 hover:bg-blue-700' : 'border-blue-200 hover:bg-blue-50'
            )}
            onClick={() => setSelectedTech(null)}
          >
            Semua
          </Button>
          {allTechs.slice(0, 8).map((tech) => (
            <Button
              key={tech}
              variant={selectedTech === tech ? 'default' : 'outline'}
              size="sm"
              className={cn(
                'rounded-full',
                selectedTech === tech ? 'bg-blue-600 hover:bg-blue-700' : 'border-blue-200 hover:bg-blue-50'
              )}
              onClick={() => setSelectedTech(selectedTech === tech ? null : tech)}
            >
              {tech}
            </Button>
          ))}
        </div>
      </div>

      <div className="mb-4 text-sm text-gray-500">
        {filtered.length} project ditemukan
      </div>

      <ProjectGrid projects={filtered} />
    </div>
  );
}
