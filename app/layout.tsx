import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LoadingBar from "@/components/LoadingBar";
import PageViewTracker from "@/components/PageViewTracker";
import { getSiteSettings } from "@/lib/storage";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://mhforrest.com";

// Generate metadata dynamically from settings
async function generateMetadataFromSettings() {
  const settings = await getSiteSettings();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: settings.siteTitle || "MH Forrest | Strategic Thinking & Systems Design",
      template: `%s | ${settings.siteTitle || "MH Forrest"}`,
    },
    description: settings.siteDescription ||
      "Personal portal of MH Forrest. A structured map of domains and a growing library of long-form thinking on systems, strategy, AI, and execution.",
    keywords: settings.metaKeywords
      ? settings.metaKeywords.split(',').map(k => k.trim())
      : [
          "MH Forrest",
          "strategic thinking",
          "systems design",
          "AI",
          "artificial intelligence",
          "entrepreneurship",
          "long-form writing",
          "technology",
          "ITZA",
          "Blocacop",
        ],
    authors: [{ name: settings.siteTitle || "MH Forrest" }],
    creator: settings.siteTitle || "MH Forrest",
    publisher: settings.siteTitle || "MH Forrest",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large" as const,
        "max-snippet": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: siteUrl,
      siteName: settings.siteTitle || "MH Forrest",
      title: settings.siteTitle || "MH Forrest | Strategic Thinking & Systems Design",
      description: settings.siteDescription ||
        "A structured map of domains and a growing library of long-form thinking on systems, strategy, AI, and execution.",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: settings.siteTitle || "MH Forrest",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: settings.siteTitle || "MH Forrest | Strategic Thinking & Systems Design",
      description: settings.siteDescription ||
        "A structured map of domains and a growing library of long-form thinking on systems, strategy, AI, and execution.",
      images: ["/og-image.png"],
      creator: settings.socialLinks?.twitter ? `@${settings.socialLinks.twitter.split('/').pop()}` : "@mhforrest",
    },
    alternates: {
      canonical: siteUrl,
    },
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

// Export metadata as async function to use dynamic settings
export async function generateMetadata(): Promise<Metadata> {
  return await generateMetadataFromSettings();
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Fetch site settings for dynamic content
  const settings = await getSiteSettings();

  return (
    <html lang="en">
      <head>
        <link rel="icon" href={settings.faviconUrl || "/favicon.ico"} sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body
        className={`${inter.variable} font-sans antialiased flex flex-col min-h-screen`}
      >
        <a href="#main-content" className="skip-to-main">
          Skip to main content
        </a>
        <Suspense fallback={null}>
          <LoadingBar />
        </Suspense>
        <PageViewTracker />
        <Header
          headerTitle={settings.headerTitle}
          logoUrl={settings.logoUrl}
        />
        <main id="main-content" className="flex-1">{children}</main>
        <Footer
          footerText={settings.footerText}
          contactEmail={settings.contactEmail}
          socialLinks={settings.socialLinks}
        />
      </body>
    </html>
  );
}
