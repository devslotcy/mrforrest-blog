/**
 * Export production data as SQL INSERT statements
 * Generates clean SQL file without permissions issues
 */

import { db } from '../lib/db/connection';
import { adminUsers, thinkingTexts, staticPages } from '../lib/db/schema';
import fs from 'fs/promises';

async function exportData() {
  console.log('📦 Exporting production data...\n');

  const sqlStatements: string[] = [];

  // Header
  sqlStatements.push('-- =====================================================');
  sqlStatements.push('-- MHForrest.com Production Data Export');
  sqlStatements.push(`-- Generated: ${new Date().toISOString()}`);
  sqlStatements.push('-- =====================================================');
  sqlStatements.push('');
  sqlStatements.push('USE `mhforrest_db`;');
  sqlStatements.push('');

  try {
    // Export admin users
    console.log('📋 Exporting admin users...');
    const admins = await db.select().from(adminUsers);

    for (const admin of admins) {
      const sql = `INSERT INTO \`admin_users\` (\`id\`, \`email\`, \`password_hash\`, \`two_factor_secret\`, \`two_factor_enabled\`, \`created_at\`, \`updated_at\`) VALUES (
  '${admin.id}',
  '${admin.email}',
  '${admin.passwordHash}',
  ${admin.twoFactorSecret ? `'${admin.twoFactorSecret}'` : 'NULL'},
  ${admin.twoFactorEnabled ? 'TRUE' : 'FALSE'},
  '${admin.createdAt.toISOString().slice(0, 19).replace('T', ' ')}',
  '${admin.updatedAt.toISOString().slice(0, 19).replace('T', ' ')}'
);`;
      sqlStatements.push(sql);
    }
    console.log(`✅ Exported ${admins.length} admin user(s)\n`);

    // Export thinking texts
    console.log('📋 Exporting thinking texts...');
    const texts = await db.select().from(thinkingTexts);

    for (const text of texts) {
      const escapedBody = text.body.replace(/'/g, "''").replace(/\\/g, '\\\\');
      const escapedSummary = text.summary.replace(/'/g, "''").replace(/\\/g, '\\\\');
      const escapedTitle = text.title.replace(/'/g, "''");

      const sql = `INSERT INTO \`thinking_texts\` (\`id\`, \`slug\`, \`title\`, \`lens\`, \`summary\`, \`body\`, \`image\`, \`published\`, \`featured_on_homepage\`, \`featured_order\`, \`seo_title\`, \`seo_description\`, \`order\`, \`created_at\`, \`updated_at\`) VALUES (
  '${text.id}',
  '${text.slug}',
  '${escapedTitle}',
  '${text.lens}',
  '${escapedSummary}',
  '${escapedBody}',
  ${text.image ? `'${text.image}'` : 'NULL'},
  ${text.published ? 'TRUE' : 'FALSE'},
  ${text.featuredOnHomepage ? 'TRUE' : 'FALSE'},
  ${text.featuredOrder || 'NULL'},
  ${text.seoTitle ? `'${text.seoTitle.replace(/'/g, "''")}'` : 'NULL'},
  ${text.seoDescription ? `'${text.seoDescription.replace(/'/g, "''")}'` : 'NULL'},
  ${text.order},
  '${text.createdAt.toISOString().slice(0, 19).replace('T', ' ')}',
  '${text.updatedAt.toISOString().slice(0, 19).replace('T', ' ')}'
);`;
      sqlStatements.push(sql);
    }
    console.log(`✅ Exported ${texts.length} thinking text(s)\n`);

    // Export static pages
    console.log('📋 Exporting static pages...');
    const pages = await db.select().from(staticPages);

    for (const page of pages) {
      const escapedSections = page.sections.replace(/'/g, "''").replace(/\\/g, '\\\\');

      const sql = `INSERT INTO \`static_pages\` (\`id\`, \`page_id\`, \`sections\`, \`updated_at\`) VALUES (
  ${page.id},
  '${page.pageId}',
  '${escapedSections}',
  '${page.updatedAt.toISOString().slice(0, 19).replace('T', ' ')}'
);`;
      sqlStatements.push(sql);
    }
    console.log(`✅ Exported ${pages.length} static page(s)\n`);

    // Write to file
    const outputFile = 'production-data.sql';
    await fs.writeFile(outputFile, sqlStatements.join('\n'));

    console.log('🎉 Export completed successfully!');
    console.log(`📄 File: ${outputFile}`);
    console.log('\n✨ To import on production server:');
    console.log(`   mysql -u mhforrest_dev -ponedeV1511pq mhforrest_db < ${outputFile}`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Export failed:', error);
    process.exit(1);
  }
}

exportData();
