/**
 * MySQL-based storage layer for MHForrest.com
 * Replaces file-based JSON storage with MySQL database
 */

import { eq, and, desc } from 'drizzle-orm';
import { db } from './db/connection';
import { adminUsers, thinkingTexts, staticPages, siteSettings } from './db/schema';
import type { Lens, AdminUser as AdminUserType, ThinkingText as ThinkingTextType, StaticPageContent, SiteSettings } from './types';

// ADMIN USER OPERATIONS

export async function getAdminUser(): Promise<AdminUserType | null> {
  try {
    const users = await db.select().from(adminUsers).limit(1);
    if (users.length === 0) return null;

    const user = users[0];
    return {
      id: user.id,
      email: user.email,
      passwordHash: user.passwordHash,
      twoFactorSecret: user.twoFactorSecret || undefined,
      twoFactorEnabled: user.twoFactorEnabled,
    };
  } catch (error) {
    console.error('Error fetching admin user:', error);
    return null;
  }
}

export async function createAdminUser(user: AdminUserType): Promise<void> {
  await db.insert(adminUsers).values({
    id: user.id,
    email: user.email,
    passwordHash: user.passwordHash,
    twoFactorSecret: user.twoFactorSecret || null,
    twoFactorEnabled: user.twoFactorEnabled,
  });
}

export async function updateAdminUser(user: AdminUserType): Promise<void> {
  await db
    .update(adminUsers)
    .set({
      email: user.email,
      passwordHash: user.passwordHash,
      twoFactorSecret: user.twoFactorSecret || null,
      twoFactorEnabled: user.twoFactorEnabled,
    })
    .where(eq(adminUsers.id, user.id));
}

// THINKING TEXTS OPERATIONS

export async function getAllThinkingTexts(): Promise<ThinkingTextType[]> {
  try {
    const texts = await db
      .select()
      .from(thinkingTexts)
      .orderBy(thinkingTexts.order);

    return texts.map(text => ({
      id: text.id,
      slug: text.slug,
      title: text.title,
      lens: text.lens as Lens,
      summary: text.summary,
      body: text.body,
      image: text.image || undefined,
      published: text.published,
      featuredOnHomepage: text.featuredOnHomepage || undefined,
      featuredOrder: text.featuredOrder || undefined,
      seoTitle: text.seoTitle || undefined,
      seoDescription: text.seoDescription || undefined,
      order: text.order,
      createdAt: text.createdAt.toISOString(),
      updatedAt: text.updatedAt.toISOString(),
    }));
  } catch (error) {
    console.error('Error fetching thinking texts:', error);
    return [];
  }
}

export async function getPublishedThinkingTexts(): Promise<ThinkingTextType[]> {
  try {
    const texts = await db
      .select()
      .from(thinkingTexts)
      .where(eq(thinkingTexts.published, true))
      .orderBy(thinkingTexts.order);

    return texts.map(text => ({
      id: text.id,
      slug: text.slug,
      title: text.title,
      lens: text.lens as Lens,
      summary: text.summary,
      body: text.body,
      image: text.image || undefined,
      published: text.published,
      featuredOnHomepage: text.featuredOnHomepage || undefined,
      featuredOrder: text.featuredOrder || undefined,
      seoTitle: text.seoTitle || undefined,
      seoDescription: text.seoDescription || undefined,
      order: text.order,
      createdAt: text.createdAt.toISOString(),
      updatedAt: text.updatedAt.toISOString(),
    }));
  } catch (error) {
    console.error('Error fetching published thinking texts:', error);
    return [];
  }
}

export async function getFeaturedThinkingTexts(): Promise<ThinkingTextType[]> {
  try {
    const texts = await db
      .select()
      .from(thinkingTexts)
      .where(
        and(
          eq(thinkingTexts.published, true),
          eq(thinkingTexts.featuredOnHomepage, true)
        )
      )
      .orderBy(thinkingTexts.featuredOrder);

    return texts.map(text => ({
      id: text.id,
      slug: text.slug,
      title: text.title,
      lens: text.lens as Lens,
      summary: text.summary,
      body: text.body,
      image: text.image || undefined,
      published: text.published,
      featuredOnHomepage: text.featuredOnHomepage || undefined,
      featuredOrder: text.featuredOrder || undefined,
      seoTitle: text.seoTitle || undefined,
      seoDescription: text.seoDescription || undefined,
      order: text.order,
      createdAt: text.createdAt.toISOString(),
      updatedAt: text.updatedAt.toISOString(),
    }));
  } catch (error) {
    console.error('Error fetching featured thinking texts:', error);
    return [];
  }
}

export async function getThinkingTextBySlug(slug: string): Promise<ThinkingTextType | null> {
  try {
    const texts = await db
      .select()
      .from(thinkingTexts)
      .where(eq(thinkingTexts.slug, slug))
      .limit(1);

    if (texts.length === 0) return null;

    const text = texts[0];
    return {
      id: text.id,
      slug: text.slug,
      title: text.title,
      lens: text.lens as Lens,
      summary: text.summary,
      body: text.body,
      image: text.image || undefined,
      published: text.published,
      featuredOnHomepage: text.featuredOnHomepage || undefined,
      featuredOrder: text.featuredOrder || undefined,
      seoTitle: text.seoTitle || undefined,
      seoDescription: text.seoDescription || undefined,
      order: text.order,
      createdAt: text.createdAt.toISOString(),
      updatedAt: text.updatedAt.toISOString(),
    };
  } catch (error) {
    console.error('Error fetching thinking text by slug:', error);
    return null;
  }
}

export async function getThinkingTextById(id: string): Promise<ThinkingTextType | null> {
  try {
    const texts = await db
      .select()
      .from(thinkingTexts)
      .where(eq(thinkingTexts.id, id))
      .limit(1);

    if (texts.length === 0) return null;

    const text = texts[0];
    return {
      id: text.id,
      slug: text.slug,
      title: text.title,
      lens: text.lens as Lens,
      summary: text.summary,
      body: text.body,
      image: text.image || undefined,
      published: text.published,
      featuredOnHomepage: text.featuredOnHomepage || undefined,
      featuredOrder: text.featuredOrder || undefined,
      seoTitle: text.seoTitle || undefined,
      seoDescription: text.seoDescription || undefined,
      order: text.order,
      createdAt: text.createdAt.toISOString(),
      updatedAt: text.updatedAt.toISOString(),
    };
  } catch (error) {
    console.error('Error fetching thinking text by ID:', error);
    return null;
  }
}

export async function createThinkingText(
  text: Omit<ThinkingTextType, 'id' | 'createdAt' | 'updatedAt'>
): Promise<ThinkingTextType> {
  const id = crypto.randomUUID();
  const now = new Date();

  console.log('Creating thinking text with data:', { id, ...text });

  try {
    await db.insert(thinkingTexts).values({
      id,
      slug: text.slug,
      title: text.title,
      lens: text.lens,
      summary: text.summary,
      body: text.body,
      image: text.image || null,
      published: text.published,
      featuredOnHomepage: text.featuredOnHomepage || false,
      featuredOrder: text.featuredOrder || null,
      seoTitle: text.seoTitle || null,
      seoDescription: text.seoDescription || null,
      order: text.order,
    });
    console.log('✅ Thinking text inserted successfully');
  } catch (error) {
    console.error('❌ Error inserting thinking text:', error);
    throw error;
  }

  const created = await getThinkingTextById(id);
  if (!created) throw new Error('Failed to create thinking text');
  console.log('✅ Thinking text created and verified:', created.id);
  return created;
}

export async function updateThinkingText(
  id: string,
  updates: Partial<Omit<ThinkingTextType, 'id' | 'createdAt'>>
): Promise<ThinkingTextType | null> {
  try {
    await db
      .update(thinkingTexts)
      .set({
        slug: updates.slug,
        title: updates.title,
        lens: updates.lens,
        summary: updates.summary,
        body: updates.body,
        image: updates.image || null,
        published: updates.published,
        featuredOnHomepage: updates.featuredOnHomepage,
        featuredOrder: updates.featuredOrder || null,
        seoTitle: updates.seoTitle || null,
        seoDescription: updates.seoDescription || null,
        order: updates.order,
      })
      .where(eq(thinkingTexts.id, id));

    return await getThinkingTextById(id);
  } catch (error) {
    console.error('Error updating thinking text:', error);
    return null;
  }
}

export async function deleteThinkingText(id: string): Promise<boolean> {
  try {
    const result = await db
      .delete(thinkingTexts)
      .where(eq(thinkingTexts.id, id));

    return true;
  } catch (error) {
    console.error('Error deleting thinking text:', error);
    return false;
  }
}

// STATIC PAGES OPERATIONS

export async function getPageContent(
  pageId: StaticPageContent['pageId']
): Promise<StaticPageContent | null> {
  try {
    const pages = await db
      .select()
      .from(staticPages)
      .where(eq(staticPages.pageId, pageId))
      .limit(1);

    if (pages.length === 0) return null;

    const page = pages[0];
    return {
      pageId: page.pageId as StaticPageContent['pageId'],
      sections: JSON.parse(page.sections),
      updatedAt: page.updatedAt.toISOString(),
    };
  } catch (error) {
    console.error('Error fetching page content:', error);
    return null;
  }
}

export async function updatePageContent(
  pageId: StaticPageContent['pageId'],
  sections: { [key: string]: string }
): Promise<StaticPageContent> {
  const existing = await db
    .select()
    .from(staticPages)
    .where(eq(staticPages.pageId, pageId))
    .limit(1);

  const sectionsJson = JSON.stringify(sections);

  if (existing.length === 0) {
    // Insert new page
    await db.insert(staticPages).values({
      pageId,
      sections: sectionsJson,
    });
  } else {
    // Update existing page
    await db
      .update(staticPages)
      .set({ sections: sectionsJson })
      .where(eq(staticPages.pageId, pageId));
  }

  const updated = await getPageContent(pageId);
  if (!updated) throw new Error('Failed to update page content');
  return updated;
}

// SITE SETTINGS OPERATIONS

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const settings = await db
      .select()
      .from(siteSettings)
      .limit(1);

    if (settings.length === 0) {
      // Return default settings if none exist
      return {
        siteTitle: 'MH Forrest',
        siteDescription: '',
        logoUrl: '',
        faviconUrl: '',
        headerTitle: 'MH Forrest',
        footerText: '',
        socialLinks: {},
        metaKeywords: '',
        googleAnalyticsId: '',
        contactEmail: '',
      };
    }

    const setting = settings[0];
    return {
      siteTitle: setting.siteTitle,
      siteDescription: setting.siteDescription || '',
      logoUrl: setting.logoUrl || '',
      faviconUrl: setting.faviconUrl || '',
      headerTitle: setting.headerTitle,
      footerText: setting.footerText || '',
      socialLinks: setting.socialLinks ? JSON.parse(setting.socialLinks) : {},
      metaKeywords: setting.metaKeywords || '',
      googleAnalyticsId: setting.googleAnalyticsId || '',
      contactEmail: setting.contactEmail || '',
    };
  } catch (error) {
    console.error('Error fetching site settings:', error);
    return {
      siteTitle: 'MH Forrest',
      siteDescription: '',
      logoUrl: '',
      faviconUrl: '',
      headerTitle: 'MH Forrest',
      footerText: '',
      socialLinks: {},
      metaKeywords: '',
      googleAnalyticsId: '',
      contactEmail: '',
    };
  }
}

export async function updateSiteSettings(settings: Partial<SiteSettings>): Promise<SiteSettings> {
  try {
    const existing = await db
      .select()
      .from(siteSettings)
      .limit(1);

    const socialLinksJson = settings.socialLinks ? JSON.stringify(settings.socialLinks) : null;

    if (existing.length === 0) {
      // Insert new settings
      await db.insert(siteSettings).values({
        siteTitle: settings.siteTitle || 'MH Forrest',
        siteDescription: settings.siteDescription || null,
        logoUrl: settings.logoUrl || null,
        faviconUrl: settings.faviconUrl || null,
        headerTitle: settings.headerTitle || 'MH Forrest',
        footerText: settings.footerText || null,
        socialLinks: socialLinksJson,
        metaKeywords: settings.metaKeywords || null,
        googleAnalyticsId: settings.googleAnalyticsId || null,
        contactEmail: settings.contactEmail || null,
      });
    } else {
      // Update existing settings
      await db
        .update(siteSettings)
        .set({
          siteTitle: settings.siteTitle,
          siteDescription: settings.siteDescription || null,
          logoUrl: settings.logoUrl || null,
          faviconUrl: settings.faviconUrl || null,
          headerTitle: settings.headerTitle,
          footerText: settings.footerText || null,
          socialLinks: socialLinksJson,
          metaKeywords: settings.metaKeywords || null,
          googleAnalyticsId: settings.googleAnalyticsId || null,
          contactEmail: settings.contactEmail || null,
        })
        .where(eq(siteSettings.id, existing[0].id));
    }

    return await getSiteSettings();
  } catch (error) {
    console.error('Error updating site settings:', error);
    throw error;
  }
}
