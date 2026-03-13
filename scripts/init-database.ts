/**
 * Database initialization script
 * Creates tables and migrates data from JSON to MySQL
 */

import { pool, db, testConnection } from '../lib/db/connection';
import {
  createAdminUser,
  createThinkingText,
  updatePageContent,
} from '../lib/db/storage';
import fs from 'fs/promises';
import path from 'path';

async function initDatabase() {
  console.log('🚀 Starting database initialization...\n');

  // Test connection
  const connected = await testConnection();
  if (!connected) {
    console.error('❌ Cannot connect to database. Please check your credentials.');
    process.exit(1);
  }

  try {
    // Create tables
    console.log('📝 Creating database tables...');

    await pool.query(`
      CREATE TABLE IF NOT EXISTS admin_users (
        id VARCHAR(36) PRIMARY KEY,
        email VARCHAR(255) NOT NULL UNIQUE,
        password_hash VARCHAR(255) NOT NULL,
        two_factor_secret VARCHAR(255),
        two_factor_enabled BOOLEAN NOT NULL DEFAULT FALSE,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS thinking_texts (
        id VARCHAR(36) PRIMARY KEY,
        slug VARCHAR(255) NOT NULL UNIQUE,
        title VARCHAR(500) NOT NULL,
        lens VARCHAR(100) NOT NULL,
        summary TEXT NOT NULL,
        body TEXT NOT NULL,
        image VARCHAR(500),
        published BOOLEAN NOT NULL DEFAULT FALSE,
        featured_on_homepage BOOLEAN DEFAULT FALSE,
        featured_order INT,
        seo_title VARCHAR(500),
        seo_description TEXT,
        \`order\` INT NOT NULL DEFAULT 0,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_published (published),
        INDEX idx_slug (slug),
        INDEX idx_order (\`order\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS static_pages (
        id INT AUTO_INCREMENT PRIMARY KEY,
        page_id VARCHAR(50) NOT NULL UNIQUE,
        sections TEXT NOT NULL,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_page_id (page_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    console.log('✅ Database tables created successfully\n');

    // Migrate data from JSON files if they exist
    console.log('📦 Migrating data from JSON files...\n');

    const dataDir = path.join(process.cwd(), 'data');

    // Migrate admin user
    try {
      const adminFile = path.join(dataDir, 'auth', 'admin.json');
      const adminData = JSON.parse(await fs.readFile(adminFile, 'utf-8'));

      await createAdminUser({
        id: adminData.id,
        email: adminData.email,
        passwordHash: adminData.passwordHash,
        twoFactorSecret: adminData.twoFactorSecret,
        twoFactorEnabled: adminData.twoFactorEnabled || false,
      });

      console.log('✅ Admin user migrated');
    } catch (error: any) {
      if (error.code === 'ENOENT') {
        console.log('⚠️  No admin user found in JSON files');
      } else if (error.message?.includes('Duplicate entry')) {
        console.log('ℹ️  Admin user already exists in database');
      } else {
        console.error('❌ Error migrating admin user:', error);
      }
    }

    // Migrate thinking texts
    try {
      const thinkingFile = path.join(dataDir, 'thinking', 'index.json');
      const thinkingData = JSON.parse(await fs.readFile(thinkingFile, 'utf-8'));

      for (const text of thinkingData) {
        try {
          await createThinkingText({
            slug: text.slug,
            title: text.title,
            lens: text.lens,
            summary: text.summary,
            body: text.body,
            image: text.image,
            published: text.published,
            featuredOnHomepage: text.featuredOnHomepage,
            featuredOrder: text.featuredOrder,
            seoTitle: text.seoTitle,
            seoDescription: text.seoDescription,
            order: text.order,
          });
          console.log(`✅ Migrated: ${text.title}`);
        } catch (error: any) {
          if (error.message?.includes('Duplicate entry')) {
            console.log(`ℹ️  Already exists: ${text.title}`);
          } else {
            console.error(`❌ Error migrating ${text.title}:`, error);
          }
        }
      }
    } catch (error: any) {
      if (error.code === 'ENOENT') {
        console.log('⚠️  No thinking texts found in JSON files');
      } else {
        console.error('❌ Error migrating thinking texts:', error);
      }
    }

    // Migrate static pages
    try {
      const pagesDir = path.join(dataDir, 'pages');
      const pageFiles = await fs.readdir(pagesDir);

      for (const file of pageFiles) {
        if (!file.endsWith('.json')) continue;

        const pageId = file.replace('.json', '');
        const pageData = JSON.parse(
          await fs.readFile(path.join(pagesDir, file), 'utf-8')
        );

        await updatePageContent(pageId as any, pageData.sections);
        console.log(`✅ Migrated page: ${pageId}`);
      }
    } catch (error: any) {
      if (error.code === 'ENOENT') {
        console.log('⚠️  No static pages found in JSON files');
      } else {
        console.error('❌ Error migrating static pages:', error);
      }
    }

    console.log('\n✅ Database initialization completed successfully!');
    console.log('\n📌 Next steps:');
    console.log('1. Add database credentials to .env.local:');
    console.log('   DB_HOST=localhost');
    console.log('   DB_USER=your_db_user');
    console.log('   DB_PASSWORD=your_db_password');
    console.log('   DB_NAME=mrforrest');
    console.log('\n2. Start your application: npm run dev');
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

initDatabase();
