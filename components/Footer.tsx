/**
 * Modern Site Footer with Gradient Accent
 */

import Link from 'next/link';

interface FooterProps {
  footerText?: string;
  contactEmail?: string;
  socialLinks?: {
    twitter?: string;
    linkedin?: string;
    github?: string;
    instagram?: string;
  };
}

export default function Footer({ footerText, contactEmail = 'hello@mhforrest.com', socialLinks = {} }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-auto border-t border-neutral-200 bg-white">
      {/* Decorative Black Bar */}
      <div className="h-1 bg-black" />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="inline-block">
              <h3 className="text-2xl font-bold text-black">
                MH Forrest
              </h3>
            </Link>
            <p className="text-neutral-600 leading-relaxed max-w-md">
              Strategic thinking, systems design, and long-form writing on AI, autonomy, and execution.
            </p>
            {contactEmail && (
              <a
                href={`mailto:${contactEmail}`}
                className="inline-flex items-center gap-2 text-black hover:text-neutral-700 font-medium group"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="group-hover:underline">Get in touch</span>
              </a>
            )}
          </div>

          {/* Navigate Section */}
          <div className="space-y-4">
            <h4 className="font-semibold text-neutral-900">Navigate</h4>
            <nav className="flex flex-col gap-3">
              <Link href="/about" className="text-neutral-600 hover:text-black transition-colors">
                About
              </Link>
              <Link href="/thinking" className="text-neutral-600 hover:text-black transition-colors">
                Thinking
              </Link>
              <Link href="/domains" className="text-neutral-600 hover:text-black transition-colors">
                Domains
              </Link>
              <Link href="/contact" className="text-neutral-600 hover:text-black transition-colors">
                Contact
              </Link>
            </nav>
          </div>

          {/* Projects Section */}
          <div className="space-y-4">
            <h4 className="font-semibold text-neutral-900">Projects</h4>
            <nav className="flex flex-col gap-3">
              <Link href="/itza" className="text-neutral-600 hover:text-black transition-colors">
                ITZA
              </Link>
              <Link href="/itza#blocacop" className="text-neutral-600 hover:text-black transition-colors">
                Blocacop
              </Link>
              {socialLinks.linkedin && (
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-600 hover:text-black transition-colors flex items-center gap-2"
                >
                  LinkedIn
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              )}
              {socialLinks.twitter && (
                <a
                  href={socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-600 hover:text-black transition-colors flex items-center gap-2"
                >
                  Twitter
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              )}
            </nav>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-neutral-200 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-neutral-600">
          <div>
            {footerText ? (
              <span>{footerText}</span>
            ) : (
              <span>© {currentYear} MH Forrest. All rights reserved.</span>
            )}
          </div>
          <div className="flex gap-6">
            <Link href="/thinking" className="hover:text-black transition-colors">
              Library
            </Link>
            <Link href="/domains" className="hover:text-black transition-colors">
              Domains
            </Link>
            <Link href="/contact" className="hover:text-black transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
