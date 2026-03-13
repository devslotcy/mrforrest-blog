/**
 * Core data models for MHForrest.com
 */

export type Lens =
  | 'Off-Grid Entrepreneur'
  | 'Mr AI'
  | 'Intelligent Idealism'
  | 'The Meaning of Life'
  | 'ITZA';

export interface ThinkingText {
  id: string;
  slug: string;
  title: string;
  lens: Lens;
  summary: string;
  body: string;
  image?: string;
  published: boolean;
  featuredOnHomepage?: boolean;
  featuredOrder?: number;
  seoTitle?: string;
  seoDescription?: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface StaticPageContent {
  pageId: 'home' | 'about' | 'domains' | 'itza' | 'contact';
  sections: {
    [key: string]: string;
  };
  updatedAt: string;
}

export interface AdminUser {
  id: string;
  email: string;
  passwordHash: string;
  twoFactorSecret?: string;
  twoFactorEnabled: boolean;
}

export interface ThinkingTextFormData {
  title: string;
  slug: string;
  lens: Lens;
  summary: string;
  body: string;
  image?: string;
  published?: boolean;
  featuredOnHomepage?: boolean;
  featuredOrder?: number;
  seoTitle?: string;
  seoDescription?: string;
  order?: number;
}

export interface SiteSettings {
  siteTitle: string;
  siteDescription: string;
  logoUrl: string;
  faviconUrl: string;
  headerTitle: string;
  footerText: string;
  socialLinks: {
    twitter?: string;
    linkedin?: string;
    github?: string;
    instagram?: string;
    [key: string]: string | undefined;
  };
  metaKeywords: string;
  googleAnalyticsId: string;
  contactEmail: string;
}

// ─── BLOCACOP TYPES ───────────────────────────────────────────

export type AssetType =
  | 'manuscript'
  | 'lyrics'
  | 'poetry'
  | 'melody'
  | 'image'
  | 'artwork'
  | 'product_design'
  | 'game_concept'
  | 'tv_format'
  | 'patent_draft'
  | 'architectural_concept'
  | 'other';

export interface BlocacopAsset {
  id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  fileSize: number;
  filePath: string;
  sha256Hash: string;
  assetType: AssetType;
  title: string;
  description?: string;
  authorName: string;
  sealed: boolean;
  previousVersionId?: string;
  sealedAt: string;
  createdAt: string;
}

export interface BlocacopAuditEvent {
  id: number;
  assetId?: string;
  shareId?: string;
  ndaId?: string;
  eventType: string;
  actorEmail?: string;
  ipAddress?: string;
  userAgent?: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
}

export interface BlocacopShare {
  id: string;
  assetId: string;
  token: string;
  recipientEmail: string;
  recipientName?: string;
  message?: string;
  expiresAt?: string;
  active: boolean;
  accessCount: number;
  lastAccessedAt?: string;
  createdAt: string;
}

export type NdaType = 'one-way' | 'mutual';

export interface BlocacopNda {
  id: string;
  assetId?: string;
  token: string;
  ndaType: NdaType;
  jurisdiction: string;
  disclosingParty: string;
  receivingParty: string;
  receivingEmail: string;
  purpose: string;
  ndaContent: string;
  sentAt?: string;
  openedAt?: string;
  signedAt?: string;
  downloadedAt?: string;
  signatureData?: string;
  ipAtOpen?: string;
  ipAtSign?: string;
  createdAt: string;
}
