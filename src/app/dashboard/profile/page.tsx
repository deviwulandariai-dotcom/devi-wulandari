import type { Metadata } from 'next';
import { createClient } from '@/lib/supabase/server';
import { Card, CardContent } from '@/components/ui/card';
import ProfileForm from './ProfileForm';

export const metadata: Metadata = { title: 'Edit Profile' };

export default async function ProfilePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user?.id)
    .single();

  return (
    <div className="max-w-2xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-blue-900">Edit Profile</h1>
        <p className="text-gray-500 text-sm mt-1">Kelola informasi profil publik kamu.</p>
      </div>

      <Card className="border border-gray-100">
        <CardContent className="p-6">
          {profile ? (
            <ProfileForm profile={profile} />
          ) : (
            <p className="text-gray-400 text-center py-8">
              Profil belum ditemukan. Pastikan kamu sudah login.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
