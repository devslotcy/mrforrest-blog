/**
 * Site Settings Page
 * Manage global site configuration
 */

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';

export default function SiteSettingsPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [formData, setFormData] = useState({
    siteTitle: 'MH Forrest',
    siteDescription: '',
    logoUrl: '',
    faviconUrl: '',
    headerTitle: 'MH Forrest',
    footerText: '',
    metaKeywords: '',
    googleAnalyticsId: '',
    contactEmail: '',
    twitterUrl: '',
    linkedinUrl: '',
    githubUrl: '',
    instagramUrl: '',
  });

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/admin/login');
    } else if (status === 'authenticated') {
      loadSettings();
    }
  }, [status, router]);

  const loadSettings = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/admin/settings');
      const data = await response.json();

      if (response.ok) {
        setFormData({
          siteTitle: data.siteTitle || 'MH Forrest',
          siteDescription: data.siteDescription || '',
          logoUrl: data.logoUrl || '',
          faviconUrl: data.faviconUrl || '',
          headerTitle: data.headerTitle || 'MH Forrest',
          footerText: data.footerText || '',
          metaKeywords: data.metaKeywords || '',
          googleAnalyticsId: data.googleAnalyticsId || '',
          contactEmail: data.contactEmail || '',
          twitterUrl: data.socialLinks?.twitter || '',
          linkedinUrl: data.socialLinks?.linkedin || '',
          githubUrl: data.socialLinks?.github || '',
          instagramUrl: data.socialLinks?.instagram || '',
        });
      }
    } catch (err) {
      console.error('Failed to load settings:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsSaving(true);

    try {
      const response = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          siteTitle: formData.siteTitle,
          siteDescription: formData.siteDescription,
          logoUrl: formData.logoUrl,
          faviconUrl: formData.faviconUrl,
          headerTitle: formData.headerTitle,
          footerText: formData.footerText,
          metaKeywords: formData.metaKeywords,
          googleAnalyticsId: formData.googleAnalyticsId,
          contactEmail: formData.contactEmail,
          socialLinks: {
            twitter: formData.twitterUrl,
            linkedin: formData.linkedinUrl,
            github: formData.githubUrl,
            instagram: formData.instagramUrl,
          },
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to save settings');
      }

      setSuccess('Settings saved successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsSaving(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  if (status === 'loading' || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-neutral-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <button
            onClick={() => router.push('/admin')}
            className="text-sm text-neutral-600 hover:text-neutral-900"
          >
            ← Back to Admin
          </button>
        </div>

        <div className="bg-white p-8 rounded-lg border border-neutral-200">
          <h1 className="text-2xl font-medium tracking-tight mb-2">Site Settings</h1>
          <p className="text-sm text-neutral-600 mb-8">
            Manage global site configuration and branding
          </p>

          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md text-sm text-red-600">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-md text-sm text-green-600">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* General Settings */}
            <div>
              <h2 className="text-lg font-medium mb-4 pb-2 border-b">General Settings</h2>
              <div className="space-y-4">
                <div>
                  <label htmlFor="siteTitle" className="block text-sm font-medium mb-2">
                    Site Title
                  </label>
                  <input
                    id="siteTitle"
                    name="siteTitle"
                    type="text"
                    value={formData.siteTitle}
                    onChange={handleChange}
                    placeholder="MH Forrest"
                    className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
                  />
                  <p className="text-xs text-neutral-500 mt-1">
                    Used in browser title and SEO meta tags
                  </p>
                </div>

                <div>
                  <label htmlFor="siteDescription" className="block text-sm font-medium mb-2">
                    Site Description
                  </label>
                  <textarea
                    id="siteDescription"
                    name="siteDescription"
                    value={formData.siteDescription}
                    onChange={handleChange}
                    placeholder="A brief description of your site"
                    rows={3}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
                  />
                  <p className="text-xs text-neutral-500 mt-1">
                    Used in SEO meta tags and social sharing
                  </p>
                </div>

                <div>
                  <label htmlFor="metaKeywords" className="block text-sm font-medium mb-2">
                    Meta Keywords
                  </label>
                  <input
                    id="metaKeywords"
                    name="metaKeywords"
                    type="text"
                    value={formData.metaKeywords}
                    onChange={handleChange}
                    placeholder="keyword1, keyword2, keyword3"
                    className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
                  />
                  <p className="text-xs text-neutral-500 mt-1">
                    Comma-separated keywords for SEO
                  </p>
                </div>

                <div>
                  <label htmlFor="contactEmail" className="block text-sm font-medium mb-2">
                    Contact Email
                  </label>
                  <input
                    id="contactEmail"
                    name="contactEmail"
                    type="email"
                    value={formData.contactEmail}
                    onChange={handleChange}
                    placeholder="contact@example.com"
                    className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
                  />
                  <p className="text-xs text-neutral-500 mt-1">
                    Primary contact email address
                  </p>
                </div>
              </div>
            </div>

            {/* Branding */}
            <div>
              <h2 className="text-lg font-medium mb-4 pb-2 border-b">Branding</h2>
              <div className="space-y-4">
                <div>
                  <label htmlFor="headerTitle" className="block text-sm font-medium mb-2">
                    Header Title
                  </label>
                  <input
                    id="headerTitle"
                    name="headerTitle"
                    type="text"
                    value={formData.headerTitle}
                    onChange={handleChange}
                    placeholder="MH Forrest"
                    className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
                  />
                  <p className="text-xs text-neutral-500 mt-1">
                    Text displayed in the site header
                  </p>
                </div>

                <div>
                  <label htmlFor="logoUrl" className="block text-sm font-medium mb-2">
                    Logo URL
                  </label>
                  <input
                    id="logoUrl"
                    name="logoUrl"
                    type="url"
                    value={formData.logoUrl}
                    onChange={handleChange}
                    placeholder="https://example.com/logo.png"
                    className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
                  />
                  <p className="text-xs text-neutral-500 mt-1">
                    URL to your site logo image (will replace header text if set)
                  </p>
                </div>

                <div>
                  <label htmlFor="faviconUrl" className="block text-sm font-medium mb-2">
                    Favicon URL
                  </label>
                  <input
                    id="faviconUrl"
                    name="faviconUrl"
                    type="url"
                    value={formData.faviconUrl}
                    onChange={handleChange}
                    placeholder="https://example.com/favicon.ico"
                    className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
                  />
                  <p className="text-xs text-neutral-500 mt-1">
                    URL to your site favicon (browser tab icon)
                  </p>
                </div>

                <div>
                  <label htmlFor="footerText" className="block text-sm font-medium mb-2">
                    Footer Text
                  </label>
                  <textarea
                    id="footerText"
                    name="footerText"
                    value={formData.footerText}
                    onChange={handleChange}
                    placeholder="© 2024 MH Forrest. All rights reserved."
                    rows={2}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
                  />
                  <p className="text-xs text-neutral-500 mt-1">
                    Custom text displayed in the site footer
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h2 className="text-lg font-medium mb-4 pb-2 border-b">Social Media Links</h2>
              <div className="space-y-4">
                <div>
                  <label htmlFor="twitterUrl" className="block text-sm font-medium mb-2">
                    Twitter / X
                  </label>
                  <input
                    id="twitterUrl"
                    name="twitterUrl"
                    type="url"
                    value={formData.twitterUrl}
                    onChange={handleChange}
                    placeholder="https://twitter.com/username"
                    className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="linkedinUrl" className="block text-sm font-medium mb-2">
                    LinkedIn
                  </label>
                  <input
                    id="linkedinUrl"
                    name="linkedinUrl"
                    type="url"
                    value={formData.linkedinUrl}
                    onChange={handleChange}
                    placeholder="https://linkedin.com/in/username"
                    className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="githubUrl" className="block text-sm font-medium mb-2">
                    GitHub
                  </label>
                  <input
                    id="githubUrl"
                    name="githubUrl"
                    type="url"
                    value={formData.githubUrl}
                    onChange={handleChange}
                    placeholder="https://github.com/username"
                    className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="instagramUrl" className="block text-sm font-medium mb-2">
                    Instagram
                  </label>
                  <input
                    id="instagramUrl"
                    name="instagramUrl"
                    type="url"
                    value={formData.instagramUrl}
                    onChange={handleChange}
                    placeholder="https://instagram.com/username"
                    className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Analytics */}
            <div>
              <h2 className="text-lg font-medium mb-4 pb-2 border-b">Analytics & Tracking</h2>
              <div className="space-y-4">
                <div>
                  <label htmlFor="googleAnalyticsId" className="block text-sm font-medium mb-2">
                    Google Analytics ID
                  </label>
                  <input
                    id="googleAnalyticsId"
                    name="googleAnalyticsId"
                    type="text"
                    value={formData.googleAnalyticsId}
                    onChange={handleChange}
                    placeholder="G-XXXXXXXXXX or UA-XXXXXXXXX-X"
                    className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
                  />
                  <p className="text-xs text-neutral-500 mt-1">
                    Your Google Analytics measurement ID
                  </p>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-6 border-t">
              <button
                type="submit"
                disabled={isSaving}
                className="w-full bg-neutral-900 text-white py-3 px-4 rounded-md hover:bg-neutral-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSaving ? 'Saving...' : 'Save Settings'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
