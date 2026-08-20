'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Download, Sparkles } from 'lucide-react';
import { GithubIcon } from '@/components/icons/BrandIcons';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getInitials } from '@/lib/utils';
import { Profile } from '@/lib/types';

interface HeroSectionProps {
  profile: Profile | null;
}

const techBadges = ['Next.js', 'TypeScript', 'React', 'Node.js', 'Supabase', 'Tailwind'];

export default function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-white -z-10" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-100/40 rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-200/20 rounded-full blur-3xl -z-10 -translate-x-1/3 translate-y-1/3" />

      <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="order-2 md:order-1"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-sm font-medium mb-6"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Available for opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900 leading-tight mb-4"
          >
            Hi, I&apos;m{' '}
            <span className="gradient-text">
              {profile?.full_name?.split(' ')[0] ?? 'Davi'}
            </span>{' '}
            👋
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-blue-600 font-medium mb-4"
          >
            {profile?.headline ?? 'Full-Stack Developer'}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-gray-600 text-lg leading-relaxed mb-8"
          >
            {profile?.bio
              ? profile.bio.slice(0, 180) + (profile.bio.length > 180 ? '...' : '')
              : 'Saya seorang developer yang passionate dalam membangun produk digital yang elegan dan fungsional. Mari berkolaborasi!'}
          </motion.p>

          {/* Tech badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap gap-2 mb-8"
          >
            {techBadges.map((tech) => (
              <Badge
                key={tech}
                variant="secondary"
                className="bg-blue-50 text-blue-700 border border-blue-100 hover:bg-blue-100 transition-colors"
              >
                {tech}
              </Badge>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap gap-3"
          >
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-7 gap-2 shadow-lg shadow-blue-200 hover:shadow-blue-300 transition-all"
              asChild
            >
              <Link href="/projects">
                Lihat Project <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>

            {profile?.github_url && (
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-7 gap-2 border-blue-200 hover:border-blue-400 hover:bg-blue-50"
                asChild
              >
                <a href={profile.github_url} target="_blank" rel="noopener noreferrer">
                  <GithubIcon className="w-4 h-4" /> GitHub
                </a>
              </Button>
            )}

            {profile?.resume_url && (
              <Button
                size="lg"
                variant="ghost"
                className="rounded-full px-7 gap-2 text-blue-600 hover:bg-blue-50"
                asChild
              >
                <a href={profile.resume_url} target="_blank" rel="noopener noreferrer">
                  <Download className="w-4 h-4" /> Resume
                </a>
              </Button>
            )}
          </motion.div>
        </motion.div>

        {/* Avatar */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="order-1 md:order-2 flex justify-center"
        >
          <div className="relative">
            {/* Decorative ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-400 to-blue-600 blur-xl opacity-20 scale-110" />
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full ring-4 ring-blue-100 ring-offset-4 overflow-hidden bg-gradient-to-br from-blue-100 to-blue-200">
              {profile?.avatar_url ? (
                <Image
                  src={profile.avatar_url}
                  alt={profile.full_name}
                  fill
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-6xl font-bold text-blue-600">
                  {getInitials(profile?.full_name ?? 'DV')}
                </div>
              )}
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-4 -right-4 glass rounded-2xl px-4 py-2 shadow-lg"
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-sm font-medium text-gray-700">Open to work</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-gray-400 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border-2 border-gray-300 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 bg-blue-400 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
