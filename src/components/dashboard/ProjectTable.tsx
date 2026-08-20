'use client';

import { useState, useTransition } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  MoreHorizontal, Pencil, Trash2, Eye, EyeOff, Star, StarOff,
} from 'lucide-react';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog, DialogContent, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import {
  deleteProject, toggleProjectStatus, toggleProjectFeatured,
} from '@/lib/actions';
import { Project } from '@/lib/types';
import { formatDate } from '@/lib/utils';

interface ProjectTableProps {
  projects: Project[];
}

export default function ProjectTable({ projects: initialProjects }: ProjectTableProps) {
  const [projects, setProjects] = useState(initialProjects);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  async function handleDelete() {
    if (!deleteId) return;
    startTransition(async () => {
      const result = await deleteProject(deleteId);
      if (result?.error) {
        toast.error(result.error);
      } else {
        setProjects((prev) => prev.filter((p) => p.id !== deleteId));
        toast.success('Project berhasil dihapus');
      }
      setDeleteId(null);
    });
  }

  async function handleToggleStatus(id: string, currentStatus: string) {
    startTransition(async () => {
      const result = await toggleProjectStatus(id, currentStatus);
      if (result?.error) {
        toast.error(result.error);
      } else {
        setProjects((prev) =>
          prev.map((p) => p.id === id ? { ...p, status: result.status as 'draft' | 'published' } : p)
        );
        toast.success(`Status diubah ke ${result.status}`);
      }
    });
  }

  async function handleToggleFeatured(id: string, currentFeatured: boolean) {
    startTransition(async () => {
      const result = await toggleProjectFeatured(id, currentFeatured);
      if (result?.error) {
        toast.error(result.error);
      } else {
        setProjects((prev) =>
          prev.map((p) => p.id === id ? { ...p, featured: !currentFeatured } : p)
        );
        toast.success(currentFeatured ? 'Dihapus dari featured' : 'Ditambah ke featured');
      }
    });
  }

  if (projects.length === 0) {
    return (
      <div className="text-center py-16 border border-dashed border-gray-200 rounded-xl">
        <p className="text-gray-400 mb-4">Belum ada project.</p>
        <Button className="bg-blue-600 hover:bg-blue-700" asChild>
          <Link href="/dashboard/projects/new">Tambah Project Pertama</Link>
        </Button>
      </div>
    );
  }

  return (
    <>
      <div className="rounded-xl border border-gray-100 overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50/70">
            <TableRow>
              <TableHead className="w-12"></TableHead>
              <TableHead>Judul</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Featured</TableHead>
              <TableHead>Diperbarui</TableHead>
              <TableHead className="w-10"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {projects.map((project) => (
              <TableRow key={project.id} className="hover:bg-blue-50/30">
                {/* Thumbnail */}
                <TableCell>
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-blue-50 flex items-center justify-center">
                    {project.thumbnail_url ? (
                      <Image
                        src={project.thumbnail_url}
                        alt={project.title}
                        width={40}
                        height={40}
                        className="object-cover w-full h-full"
                      />
                    ) : (
                      <span className="text-blue-500 font-bold text-sm">
                        {project.title.charAt(0)}
                      </span>
                    )}
                  </div>
                </TableCell>

                {/* Title */}
                <TableCell>
                  <div>
                    <p className="font-medium text-gray-900 line-clamp-1">{project.title}</p>
                    <p className="text-xs text-gray-400 line-clamp-1">{project.description}</p>
                  </div>
                </TableCell>

                {/* Status */}
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Switch
                      id={`status-${project.id}`}
                      checked={project.status === 'published'}
                      onCheckedChange={() => handleToggleStatus(project.id, project.status)}
                      disabled={isPending}
                    />
                    <Badge
                      variant={project.status === 'published' ? 'default' : 'secondary'}
                      className={project.status === 'published'
                        ? 'bg-green-100 text-green-700 border-0'
                        : 'bg-gray-100 text-gray-500 border-0'
                      }
                    >
                      {project.status === 'published' ? 'Published' : 'Draft'}
                    </Badge>
                  </div>
                </TableCell>

                {/* Featured */}
                <TableCell>
                  <button
                    onClick={() => handleToggleFeatured(project.id, project.featured)}
                    disabled={isPending}
                    className="p-1.5 rounded-lg hover:bg-yellow-50 transition-colors"
                  >
                    {project.featured
                      ? <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      : <StarOff className="w-4 h-4 text-gray-300" />
                    }
                  </button>
                </TableCell>

                {/* Date */}
                <TableCell className="text-sm text-gray-400">
                  {formatDate(project.updated_at)}
                </TableCell>

                {/* Actions */}
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="w-8 h-8">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/projects/${project.slug}`} target="_blank" className="gap-2 flex items-center">
                          <Eye className="w-4 h-4" /> Lihat
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href={`/dashboard/projects/${project.id}/edit`} className="gap-2 flex items-center">
                          <Pencil className="w-4 h-4" /> Edit
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        className="text-red-500 focus:text-red-600 focus:bg-red-50 gap-2"
                        onClick={() => setDeleteId(project.id)}
                      >
                        <Trash2 className="w-4 h-4" /> Hapus
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Delete Confirmation */}
      <Dialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Hapus Project?</DialogTitle>
            <DialogDescription>
              Tindakan ini tidak dapat dibatalkan. Project beserta semua gambarnya akan dihapus permanen.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteId(null)}>Batal</Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={isPending}
            >
              {isPending ? 'Menghapus...' : 'Ya, Hapus'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
