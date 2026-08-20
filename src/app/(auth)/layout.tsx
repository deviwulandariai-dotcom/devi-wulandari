import { Code2 } from 'lucide-react';
import Link from 'next/link';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen grid md:grid-cols-2">
      {/* Left — Branding */}
      <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-blue-700 to-blue-900 p-12 text-white">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
            <Code2 className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-lg">Davi</span>
        </Link>

        <div>
          <blockquote className="text-2xl font-semibold leading-relaxed mb-4">
            &ldquo;Great software is built by passionate developers who never stop learning.&rdquo;
          </blockquote>
          <p className="text-blue-200">— Admin Dashboard</p>
        </div>

        <div className="text-blue-300 text-sm">
          © {new Date().getFullYear()} Davi Portfolio
        </div>
      </div>

      {/* Right — Form */}
      <div className="flex items-center justify-center p-6 bg-white">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="md:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <Code2 className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg text-blue-900">Davi</span>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
