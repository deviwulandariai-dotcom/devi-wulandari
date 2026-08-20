'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { GithubIcon } from '@/components/icons/BrandIcons';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Project } from '@/lib/types';

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <Card className="group overflow-hidden border border-gray-100 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-50 transition-all duration-300 bg-white h-full flex flex-col">
        {/* Thumbnail */}
        <div className="relative h-48 bg-gradient-to-br from-blue-50 to-blue-100 overflow-hidden">
          {project.thumbnail_url ? (
            <Image
              src={project.thumbnail_url}
              alt={project.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-2xl bg-blue-200/50 flex items-center justify-center">
                <span className="text-2xl font-bold text-blue-500">
                  {project.title.charAt(0).toUpperCase()}
                </span>
              </div>
            </div>
          )}
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-blue-900/0 group-hover:bg-blue-900/10 transition-all duration-300" />

          {/* Featured badge */}
          {project.featured && (
            <div className="absolute top-3 left-3">
              <Badge className="bg-blue-600 text-white text-xs">Featured</Badge>
            </div>
          )}

          {/* Quick action buttons */}
          <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-blue-50 transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                <ExternalLink className="w-3.5 h-3.5 text-blue-600" />
              </a>
            )}
            {project.source_url && (
              <a
                href={project.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-blue-50 transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                <GithubIcon className="w-3.5 h-3.5 text-gray-700" />
              </a>
            )}
          </div>
        </div>

        <CardContent className="p-5 flex-1 flex flex-col">
          <h3 className="font-bold text-blue-900 text-lg mb-2 group-hover:text-blue-600 transition-colors line-clamp-1">
            {project.title}
          </h3>

          <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2 flex-1">
            {project.description || 'Tidak ada deskripsi.'}
          </p>

          {/* Tech Stack */}
          {project.tech_stack && project.tech_stack.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {project.tech_stack.slice(0, 4).map((tech) => (
                <Badge
                  key={tech}
                  variant="secondary"
                  className="text-xs bg-blue-50 text-blue-600 border-0 hover:bg-blue-100"
                >
                  {tech}
                </Badge>
              ))}
              {project.tech_stack.length > 4 && (
                <Badge variant="secondary" className="text-xs bg-gray-50 text-gray-500">
                  +{project.tech_stack.length - 4}
                </Badge>
              )}
            </div>
          )}

          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-between text-blue-600 hover:text-blue-700 hover:bg-blue-50 mt-auto"
            asChild
          >
            <Link href={`/projects/${project.slug}`}>
              Lihat Detail <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
