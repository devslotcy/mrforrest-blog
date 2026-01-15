/**
 * Site header - appears on all public pages
 */

import Link from 'next/link';

export default function Header() {
  return (
    <header className="border-b border-neutral-200">
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-xl font-medium tracking-tight">
            MH Forrest
          </Link>

          <nav className="flex gap-8 text-sm">
            <Link href="/about" className="hover:text-neutral-600 transition-colors">
              About
            </Link>
            <Link href="/domains" className="hover:text-neutral-600 transition-colors">
              Domains
            </Link>
            <Link href="/thinking" className="hover:text-neutral-600 transition-colors">
              Thinking
            </Link>
            <Link href="/itza" className="hover:text-neutral-600 transition-colors">
              ITZA
            </Link>
            <Link href="/contact" className="hover:text-neutral-600 transition-colors">
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
