/**
 * MySQL-based storage layer for MHForrest.com
 * Replaces file-based JSON storage with MySQL database
 */

import { eq, and, desc } from 'drizzle-orm';
import { db } from './connection';
import { adminUsers, thinkingTexts, staticPages } from './schema';
import type { Lens, AdminUser as AdminUserType, ThinkingText as ThinkingTextType, StaticPageContent } from '../types';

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

  const created = await getThinkingTextById(id);
  if (!created) throw new Error('Failed to create thinking text');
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
