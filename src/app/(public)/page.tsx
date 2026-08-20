import type { Metadata } from 'next';
import { createClient } from '@/lib/supabase/server';
import HeroSection from '@/components/public/HeroSection';
import ProjectGrid from '@/components/public/ProjectGrid';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/icons/BrandIcons';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export const metadata: Metadata = {
  title: 'Home',
  description: 'Portfolio pribadi — Full-Stack Developer. Lihat project dan karya terbaik saya.',
};

export const revalidate = 60;

const techStackDisplay = [
  { name: 'Next.js', icon: '⚡' },
  { name: 'TypeScript', icon: '🔷' },
  { name: 'React', icon: '⚛️' },
  { name: 'Node.js', icon: '🟢' },
  { name: 'PostgreSQL', icon: '🐘' },
  { name: 'Supabase', icon: '🦺' },
  { name: 'Tailwind CSS', icon: '🎨' },
  { name: 'Docker', icon: '🐳' },
  { name: 'Git', icon: '🌿' },
];

export default async function HomePage() {
  const supabase = await createClient();

  const [{ data: profiles }, { data: featuredProjects }] = await Promise.all([
    supabase.from('profiles').select('*').limit(1),
    supabase
      .from('projects')
      .select('*')
      .eq('status', 'published')
      .eq('featured', true)
      .order('sort_order', { ascending: true })
      .limit(6),
  ]);

  const profile = profiles?.[0] ?? null;

  return (
    <>
      {/* Hero */}
      <HeroSection profile={profile} />

      {/* Featured Projects */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-blue-500 font-semibold text-sm uppercase tracking-wider">Portfolio</span>
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mt-2">
                Project Terpilih
              </h2>
              <p className="text-gray-500 mt-2">Beberapa karya terbaik yang pernah saya buat.</p>
            </div>
            <Button variant="outline" className="border-blue-200 hover:border-blue-400 hover:bg-blue-50 self-start md:self-auto" asChild>
              <Link href="/projects" className="gap-2 flex items-center">
                Semua Project <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          <ProjectGrid projects={featuredProjects ?? []} />
        </div>
      </section>

      {/* About Brief */}
      {profile && (
        <section className="py-24 bg-blue-50/50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <span className="text-blue-500 font-semibold text-sm uppercase tracking-wider">About Me</span>
                <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mt-2 mb-6">
                  Tentang Saya
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {profile.bio || 'Saya adalah developer yang bersemangat dalam membangun solusi digital yang inovatif dan berdampak.'}
                </p>
                <div className="flex flex-wrap gap-3">
                  {profile.email && (
                    <Button variant="outline" size="sm" className="gap-2 rounded-full" asChild>
                      <a href={`mailto:${profile.email}`}>
                        <Mail className="w-4 h-4" /> Email Saya
                      </a>
                    </Button>
                  )}
                  {profile.linkedin_url && (
                    <Button variant="outline" size="sm" className="gap-2 rounded-full" asChild>
                      <a href={profile.linkedin_url} target="_blank" rel="noopener noreferrer">
                        <LinkedinIcon className="w-4 h-4" /> LinkedIn
                      </a>
                    </Button>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { number: '10+', label: 'Project Selesai' },
                  { number: '3+', label: 'Tahun Pengalaman' },
                  { number: '100%', label: 'Client Satisfaction' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white rounded-2xl p-6 text-center shadow-sm border border-blue-50">
                    <div className="text-3xl font-bold gradient-text mb-2">{stat.number}</div>
                    <div className="text-xs text-gray-500 leading-tight">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Tech Stack */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <span className="text-blue-500 font-semibold text-sm uppercase tracking-wider">Tech Stack</span>
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mt-2 mb-12">
            Teknologi yang Saya Kuasai
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {techStackDisplay.map((tech) => (
              <div
                key={tech.name}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-50 border border-blue-100 hover:border-blue-300 hover:bg-blue-100 hover:scale-105 transition-all cursor-default"
              >
                <span>{tech.icon}</span>
                <span className="font-medium text-blue-800 text-sm">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="py-24 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Mari Berkolaborasi! 🚀
          </h2>
          <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
            Apakah kamu memiliki project menarik? Saya selalu terbuka untuk kesempatan baru dan kolaborasi yang bermakna.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {profile?.email && (
              <Button size="lg" className="bg-white text-blue-700 hover:bg-blue-50 rounded-full px-8 gap-2 font-semibold" asChild>
                <a href={`mailto:${profile.email}`}>
                  <Mail className="w-4 h-4" /> Kirim Email
                </a>
              </Button>
            )}
            {profile?.github_url && (
              <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 rounded-full px-8 gap-2" asChild>
                <a href={profile.github_url} target="_blank" rel="noopener noreferrer">
                  <GithubIcon className="w-4 h-4" /> GitHub
                </a>
              </Button>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
