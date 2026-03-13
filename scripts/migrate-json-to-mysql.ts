/**
 * Migration Script: JSON to MySQL
 * Transfers all data from JSON files to MySQL database
 */

import { db, pool } from '../lib/db/connection';
import { adminUsers, thinkingTexts, staticPages } from '../lib/db/schema';
import fs from 'fs/promises';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');

interface JsonAdminUser {
  id: string;
  email: string;
  passwordHash: string;
  twoFactorSecret?: string;
  twoFactorEnabled: boolean;
}

interface JsonThinkingText {
  id: string;
  slug: string;
  title: string;
  lens: string;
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

interface JsonStaticPage {
  id?: string;
  pageId?: string;
  sections: { [key: string]: string };
  updatedAt: string;
}

async function migrateAdminUser() {
  console.log('📋 Migrating admin user...');

  try {
    const adminFile = path.join(DATA_DIR, 'auth', 'admin.json');
    const data = await fs.readFile(adminFile, 'utf-8');
    const admin: JsonAdminUser = JSON.parse(data);

    await db.insert(adminUsers).values({
      id: admin.id,
      email: admin.email,
      passwordHash: admin.passwordHash,
      twoFactorSecret: admin.twoFactorSecret || null,
      twoFactorEnabled: admin.twoFactorEnabled,
    });

    console.log('✅ Admin user migrated:', admin.email);
  } catch (error) {
    console.error('❌ Error migrating admin user:', error);
    throw error;
  }
}

async function migrateThinkingTexts() {
  console.log('📋 Migrating thinking texts...');

  try {
    const thinkingFile = path.join(DATA_DIR, 'thinking', 'index.json');
    const data = await fs.readFile(thinkingFile, 'utf-8');
    const texts: JsonThinkingText[] = JSON.parse(data);

    for (const text of texts) {
      await db.insert(thinkingTexts).values({
        id: text.id,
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

      console.log('  ✓ Migrated:', text.title);
    }

    console.log(`✅ Migrated ${texts.length} thinking texts`);
  } catch (error) {
    console.error('❌ Error migrating thinking texts:', error);
    throw error;
  }
}

async function migrateStaticPages() {
  console.log('📋 Migrating static pages...');

  try {
    const pagesDir = path.join(DATA_DIR, 'pages');
    const files = await fs.readdir(pagesDir);
    const jsonFiles = files.filter(f => f.endsWith('.json'));

    for (const file of jsonFiles) {
      const pageFile = path.join(pagesDir, file);
      const data = await fs.readFile(pageFile, 'utf-8');
      const page: JsonStaticPage = JSON.parse(data);

      const pageId = page.pageId || page.id || file.replace('.json', '');

      await db.insert(staticPages).values({
        pageId: pageId,
        sections: JSON.stringify(page.sections),
      });

      console.log('  ✓ Migrated page:', pageId);
    }

    console.log(`✅ Migrated ${jsonFiles.length} static pages`);
  } catch (error) {
    console.error('❌ Error migrating static pages:', error);
    throw error;
  }
}

async function runMigration() {
  console.log('🚀 Starting JSON to MySQL migration...\n');

  try {
    // Test database connection
    console.log('🔍 Testing database connection...');
    const connection = await pool.getConnection();
    await connection.ping();
    connection.release();
    console.log('✅ Database connection successful\n');

    // Run migrations
    await migrateAdminUser();
    console.log('');
    await migrateThinkingTexts();
    console.log('');
    await migrateStaticPages();

    console.log('\n🎉 Migration completed successfully!');
    console.log('\n⚠️  IMPORTANT: Backup your JSON files before deleting them!');
    console.log('   JSON files location: ./data/');

    process.exit(0);
  } catch (error) {
    console.error('\n❌ Migration failed:', error);
    process.exit(1);
  }
}

runMigration();
