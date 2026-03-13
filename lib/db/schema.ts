/**
 * MySQL Database Schema using Drizzle ORM
 */

import {
  mysqlTable,
  varchar,
  text,
  boolean,
  timestamp,
  int,
  serial,
} from 'drizzle-orm/mysql-core';

/**
 * Admin Users Table
 * Stores admin authentication and 2FA data
 */
export const adminUsers = mysqlTable('admin_users', {
  id: varchar('id', { length: 36 }).primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  passwordHash: varchar('password_hash', { length: 255 }).notNull(),
  twoFactorSecret: varchar('two_factor_secret', { length: 255 }),
  twoFactorEnabled: boolean('two_factor_enabled').notNull().default(false),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow().onUpdateNow(),
});

/**
 * Thinking Texts Table
 * Stores blog posts/articles
 */
export const thinkingTexts = mysqlTable('thinking_texts', {
  id: varchar('id', { length: 36 }).primaryKey(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  title: varchar('title', { length: 500 }).notNull(),
  lens: varchar('lens', { length: 100 }).notNull(),
  summary: text('summary').notNull(),
  body: text('body').notNull(),
  image: varchar('image', { length: 500 }),
  published: boolean('published').notNull().default(false),
  featuredOnHomepage: boolean('featured_on_homepage').default(false),
  featuredOrder: int('featured_order'),
  seoTitle: varchar('seo_title', { length: 500 }),
  seoDescription: text('seo_description'),
  order: int('order').notNull().default(0),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow().onUpdateNow(),
});

/**
 * Static Pages Table
 * Stores editable content for static pages (home, about, etc.)
 */
export const staticPages = mysqlTable('static_pages', {
  id: serial('id').primaryKey(),
  pageId: varchar('page_id', { length: 50 }).notNull().unique(),
  sections: text('sections').notNull(), // JSON string of sections
  updatedAt: timestamp('updated_at').notNull().defaultNow().onUpdateNow(),
});

/**
 * Page Views Table
 * Tracks page views for analytics
 */
export const pageViews = mysqlTable('page_views', {
  id: serial('id').primaryKey(),
  path: varchar('path', { length: 500 }).notNull(),
  referrer: varchar('referrer', { length: 500 }),
  userAgent: varchar('user_agent', { length: 500 }),
  ipAddress: varchar('ip_address', { length: 45 }),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

/**
 * Site Settings Table
 * Stores global site configuration
 */
export const siteSettings = mysqlTable('site_settings', {
  id: serial('id').primaryKey(),
  siteTitle: varchar('site_title', { length: 255 }).notNull().default('MH Forrest'),
  siteDescription: text('site_description'),
  logoUrl: varchar('logo_url', { length: 500 }),
  faviconUrl: varchar('favicon_url', { length: 500 }),
  headerTitle: varchar('header_title', { length: 255 }).notNull().default('MH Forrest'),
  footerText: text('footer_text'),
  socialLinks: text('social_links'), // JSON string
  metaKeywords: text('meta_keywords'),
  googleAnalyticsId: varchar('google_analytics_id', { length: 50 }),
  contactEmail: varchar('contact_email', { length: 255 }),
  updatedAt: timestamp('updated_at').notNull().defaultNow().onUpdateNow(),
});

export type AdminUser = typeof adminUsers.$inferSelect;
export type NewAdminUser = typeof adminUsers.$inferInsert;

export type ThinkingText = typeof thinkingTexts.$inferSelect;
export type NewThinkingText = typeof thinkingTexts.$inferInsert;

export type StaticPage = typeof staticPages.$inferSelect;
export type NewStaticPage = typeof staticPages.$inferInsert;

export type PageView = typeof pageViews.$inferSelect;
export type NewPageView = typeof pageViews.$inferInsert;

export type SiteSetting = typeof siteSettings.$inferSelect;
export type NewSiteSetting = typeof siteSettings.$inferInsert;

/**
 * BLOCACOP Assets Table
 * Stores uploaded files with hash, timestamp, and sealed status
 */
export const blacocapAssets = mysqlTable('blocacop_assets', {
  id: varchar('id', { length: 36 }).primaryKey(),
  filename: varchar('filename', { length: 500 }).notNull(),
  originalName: varchar('original_name', { length: 500 }).notNull(),
  mimeType: varchar('mime_type', { length: 100 }).notNull(),
  fileSize: int('file_size').notNull(),
  filePath: varchar('file_path', { length: 1000 }).notNull(),
  sha256Hash: varchar('sha256_hash', { length: 64 }).notNull(),
  assetType: varchar('asset_type', { length: 100 }).notNull(), // manuscript, lyrics, image, etc.
  title: varchar('title', { length: 500 }).notNull(),
  description: text('description'),
  authorName: varchar('author_name', { length: 255 }).notNull(),
  sealed: boolean('sealed').notNull().default(true),
  previousVersionId: varchar('previous_version_id', { length: 36 }),
  sealedAt: timestamp('sealed_at').notNull().defaultNow(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

/**
 * BLOCACOP Audit Log Table
 * Immutable event log — insert only, never update or delete
 */
export const blocacopAuditLog = mysqlTable('blocacop_audit_log', {
  id: serial('id').primaryKey(),
  assetId: varchar('asset_id', { length: 36 }),
  shareId: varchar('share_id', { length: 36 }),
  ndaId: varchar('nda_id', { length: 36 }),
  eventType: varchar('event_type', { length: 100 }).notNull(), // upload, share_created, share_accessed, nda_sent, nda_opened, nda_signed, nda_downloaded
  actorEmail: varchar('actor_email', { length: 255 }),
  ipAddress: varchar('ip_address', { length: 45 }),
  userAgent: varchar('user_agent', { length: 500 }),
  metadata: text('metadata'), // JSON string for extra event data
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

/**
 * BLOCACOP Shares Table
 * Controlled disclosure links with access tracking
 */
export const blocacopShares = mysqlTable('blocacop_shares', {
  id: varchar('id', { length: 36 }).primaryKey(),
  assetId: varchar('asset_id', { length: 36 }).notNull(),
  token: varchar('token', { length: 64 }).notNull().unique(),
  recipientEmail: varchar('recipient_email', { length: 255 }).notNull(),
  recipientName: varchar('recipient_name', { length: 255 }),
  message: text('message'),
  expiresAt: timestamp('expires_at'),
  active: boolean('active').notNull().default(true),
  accessCount: int('access_count').notNull().default(0),
  lastAccessedAt: timestamp('last_accessed_at'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

/**
 * BLOCACOP NDAs Table
 * NDA generation, delivery, and signing tracking
 */
export const blocacopNdas = mysqlTable('blocacop_ndas', {
  id: varchar('id', { length: 36 }).primaryKey(),
  assetId: varchar('asset_id', { length: 36 }),
  token: varchar('token', { length: 64 }).notNull().unique(),
  ndaType: varchar('nda_type', { length: 20 }).notNull().default('one-way'), // one-way | mutual
  jurisdiction: varchar('jurisdiction', { length: 100 }).notNull(),
  disclosingParty: varchar('disclosing_party', { length: 255 }).notNull(),
  receivingParty: varchar('receiving_party', { length: 255 }).notNull(),
  receivingEmail: varchar('receiving_email', { length: 255 }).notNull(),
  purpose: text('purpose').notNull(),
  ndaContent: text('nda_content').notNull(),
  sentAt: timestamp('sent_at'),
  openedAt: timestamp('opened_at'),
  signedAt: timestamp('signed_at'),
  downloadedAt: timestamp('downloaded_at'),
  signatureData: text('signature_data'),
  ipAtOpen: varchar('ip_at_open', { length: 45 }),
  ipAtSign: varchar('ip_at_sign', { length: 45 }),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export type BlocacopAsset = typeof blacocapAssets.$inferSelect;
export type NewBlocacopAsset = typeof blacocapAssets.$inferInsert;

export type BlocacopAuditLog = typeof blocacopAuditLog.$inferSelect;
export type NewBlocacopAuditLog = typeof blocacopAuditLog.$inferInsert;

export type BlocacopShare = typeof blocacopShares.$inferSelect;
export type NewBlocacopShare = typeof blocacopShares.$inferInsert;

export type BlocacopNda = typeof blocacopNdas.$inferSelect;
export type NewBlocacopNda = typeof blocacopNdas.$inferInsert;
