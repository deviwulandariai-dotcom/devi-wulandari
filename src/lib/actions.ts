'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

// ─── Auth ──────────────────────────────────────────────────────────────────

export async function login(formData: FormData) {
  const supabase = await createClient();
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: error.message };

  revalidatePath('/', 'layout');
  redirect('/dashboard');
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath('/', 'layout');
  redirect('/login');
}

// ─── Projects ──────────────────────────────────────────────────────────────

export async function createProject(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Unauthorized' };

  const payload = {
    user_id: user.id,
    title: formData.get('title') as string,
    slug: formData.get('slug') as string,
    description: formData.get('description') as string,
    content: formData.get('content') as string,
    thumbnail_url: formData.get('thumbnail_url') as string,
    live_url: formData.get('live_url') as string,
    source_url: formData.get('source_url') as string,
    tech_stack: JSON.parse((formData.get('tech_stack') as string) || '[]'),
    status: formData.get('status') as string || 'draft',
    featured: formData.get('featured') === 'true',
  };

  const { data, error } = await supabase.from('projects').insert(payload).select().single();
  if (error) return { error: error.message };

  revalidatePath('/dashboard/projects');
  revalidatePath('/projects');
  revalidatePath('/');
  redirect('/dashboard/projects');
}

export async function updateProject(id: string, formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Unauthorized' };

  const payload = {
    title: formData.get('title') as string,
    slug: formData.get('slug') as string,
    description: formData.get('description') as string,
    content: formData.get('content') as string,
    thumbnail_url: formData.get('thumbnail_url') as string,
    live_url: formData.get('live_url') as string,
    source_url: formData.get('source_url') as string,
    tech_stack: JSON.parse((formData.get('tech_stack') as string) || '[]'),
    status: formData.get('status') as string || 'draft',
    featured: formData.get('featured') === 'true',
  };

  const { error } = await supabase
    .from('projects')
    .update(payload)
    .eq('id', id)
    .eq('user_id', user.id);

  if (error) return { error: error.message };

  revalidatePath('/dashboard/projects');
  revalidatePath('/projects');
  revalidatePath('/');
  redirect('/dashboard/projects');
}

export async function deleteProject(id: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Unauthorized' };

  const { error } = await supabase
    .from('projects')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id);

  if (error) return { error: error.message };

  revalidatePath('/dashboard/projects');
  revalidatePath('/projects');
  revalidatePath('/');
  return { success: true };
}

export async function toggleProjectStatus(id: string, currentStatus: string) {
  const supabase = await createClient();
  const newStatus = currentStatus === 'published' ? 'draft' : 'published';

  const { error } = await supabase
    .from('projects')
    .update({ status: newStatus })
    .eq('id', id);

  if (error) return { error: error.message };

  revalidatePath('/dashboard/projects');
  revalidatePath('/projects');
  revalidatePath('/');
  return { success: true, status: newStatus };
}

export async function toggleProjectFeatured(id: string, currentFeatured: boolean) {
  const supabase = await createClient();

  const { error } = await supabase
    .from('projects')
    .update({ featured: !currentFeatured })
    .eq('id', id);

  if (error) return { error: error.message };

  revalidatePath('/dashboard/projects');
  revalidatePath('/');
  return { success: true };
}

// ─── Profile ───────────────────────────────────────────────────────────────

export async function updateProfile(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Unauthorized' };

  const payload = {
    full_name: formData.get('full_name') as string,
    headline: formData.get('headline') as string,
    bio: formData.get('bio') as string,
    avatar_url: formData.get('avatar_url') as string,
    email: formData.get('email') as string,
    github_url: formData.get('github_url') as string,
    linkedin_url: formData.get('linkedin_url') as string,
    website_url: formData.get('website_url') as string,
    resume_url: formData.get('resume_url') as string,
  };

  const { error } = await supabase
    .from('profiles')
    .update(payload)
    .eq('id', user.id);

  if (error) return { error: error.message };

  revalidatePath('/dashboard/profile');
  revalidatePath('/');
  return { success: true };
}

// ─── Image Upload ──────────────────────────────────────────────────────────

export async function uploadImage(file: File, bucket: 'avatars' | 'projects'): Promise<{ url?: string; error?: string }> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Unauthorized' };

  const ext = file.name.split('.').pop();
  const fileName = `${user.id}/${Date.now()}.${ext}`;

  const { error } = await supabase.storage.from(bucket).upload(fileName, file, {
    cacheControl: '3600',
    upsert: false,
  });

  if (error) return { error: error.message };

  const { data } = supabase.storage.from(bucket).getPublicUrl(fileName);
  return { url: data.publicUrl };
}

export async function deleteImage(path: string, bucket: 'avatars' | 'projects') {
  const supabase = await createClient();
  const { error } = await supabase.storage.from(bucket).remove([path]);
  if (error) return { error: error.message };
  return { success: true };
}
