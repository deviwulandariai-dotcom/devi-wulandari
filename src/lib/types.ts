export type Profile = {
  id: string;
  full_name: string;
  headline: string;
  bio: string;
  avatar_url: string;
  email: string;
  github_url: string;
  linkedin_url: string;
  website_url: string;
  resume_url: string;
  created_at: string;
  updated_at: string;
};

export type ProjectStatus = 'draft' | 'published';

export type Project = {
  id: string;
  user_id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  thumbnail_url: string;
  live_url: string;
  source_url: string;
  tech_stack: string[];
  status: ProjectStatus;
  featured: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
  project_images?: ProjectImage[];
};

export type ProjectImage = {
  id: string;
  project_id: string;
  image_url: string;
  caption: string;
  sort_order: number;
  created_at: string;
};
