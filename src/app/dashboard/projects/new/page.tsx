import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import ProjectForm from '@/components/dashboard/ProjectForm';

export const metadata: Metadata = { title: 'Tambah Project' };

export default function NewProjectPage() {
  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-blue-900">Tambah Project Baru</h1>
        <p className="text-gray-500 text-sm mt-1">Isi semua informasi project yang ingin kamu tambahkan.</p>
      </div>

      <Card className="border border-gray-100">
        <CardContent className="p-6">
          <ProjectForm />
        </CardContent>
      </Card>
    </div>
  );
}
