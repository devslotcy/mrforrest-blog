/**
 * File-based storage layer for MHForrest.com
 * Simple, maintainable, version-controllable content storage
 */

import fs from 'fs/promises';
import path from 'path';
import { ThinkingText, StaticPageContent, AdminUser } from './types';

const DATA_DIR = path.join(process.cwd(), 'data');
const THINKING_FILE = path.join(DATA_DIR, 'thinking', 'index.json');
const PAGES_DIR = path.join(DATA_DIR, 'pages');
const ADMIN_FILE = path.join(DATA_DIR, 'auth', 'admin.json');

// Ensure data directories exist
async function ensureDataDirs() {
  await fs.mkdir(path.join(DATA_DIR, 'thinking'), { recursive: true });
  await fs.mkdir(path.join(DATA_DIR, 'pages'), { recursive: true });
  await fs.mkdir(path.join(DATA_DIR, 'auth'), { recursive: true });
}

// Initialize with empty data if files don't exist
async function initializeIfNeeded() {
  await ensureDataDirs();

  try {
    await fs.access(THINKING_FILE);
  } catch {
    await fs.writeFile(THINKING_FILE, JSON.stringify([], null, 2));
  }
}

// THINKING TEXTS
export async function getAllThinkingTexts(): Promise<ThinkingText[]> {
  await initializeIfNeeded();
  try {
    const data = await fs.readFile(THINKING_FILE, 'utf-8');
    const texts = JSON.parse(data) as ThinkingText[];
    return texts.sort((a, b) => a.order - b.order);
  } catch {
    return [];
  }
}

export async function getPublishedThinkingTexts(): Promise<ThinkingText[]> {
  const texts = await getAllThinkingTexts();
  return texts.filter(t => t.published);
}

export async function getFeaturedThinkingTexts(): Promise<ThinkingText[]> {
  const texts = await getAllThinkingTexts();
  return texts
    .filter(t => t.published && t.featuredOnHomepage)
    .sort((a, b) => (a.featuredOrder || 0) - (b.featuredOrder || 0));
}

export async function getThinkingTextBySlug(slug: string): Promise<ThinkingText | null> {
  const texts = await getAllThinkingTexts();
  return texts.find(t => t.slug === slug) || null;
}

export async function getThinkingTextById(id: string): Promise<ThinkingText | null> {
  const texts = await getAllThinkingTexts();
  return texts.find(t => t.id === id) || null;
}

export async function createThinkingText(text: Omit<ThinkingText, 'id' | 'createdAt' | 'updatedAt'>): Promise<ThinkingText> {
  await initializeIfNeeded();
  const texts = await getAllThinkingTexts();

  const newText: ThinkingText = {
    ...text,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  texts.push(newText);
  await fs.writeFile(THINKING_FILE, JSON.stringify(texts, null, 2));

  return newText;
}

export async function updateThinkingText(id: string, updates: Partial<Omit<ThinkingText, 'id' | 'createdAt'>>): Promise<ThinkingText | null> {
  await initializeIfNeeded();
  const texts = await getAllThinkingTexts();
  const index = texts.findIndex(t => t.id === id);

  if (index === -1) return null;

  texts[index] = {
    ...texts[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  await fs.writeFile(THINKING_FILE, JSON.stringify(texts, null, 2));

  return texts[index];
}

export async function deleteThinkingText(id: string): Promise<boolean> {
  await initializeIfNeeded();
  const texts = await getAllThinkingTexts();
  const filtered = texts.filter(t => t.id !== id);

  if (filtered.length === texts.length) return false;

  await fs.writeFile(THINKING_FILE, JSON.stringify(filtered, null, 2));

  return true;
}

// STATIC PAGES
export async function getPageContent(pageId: StaticPageContent['pageId']): Promise<StaticPageContent | null> {
  await initializeIfNeeded();
  const filePath = path.join(PAGES_DIR, `${pageId}.json`);

  try {
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data) as StaticPageContent;
  } catch {
    return null;
  }
}

export async function updatePageContent(pageId: StaticPageContent['pageId'], sections: { [key: string]: string }): Promise<StaticPageContent> {
  await initializeIfNeeded();
  const filePath = path.join(PAGES_DIR, `${pageId}.json`);

  const content: StaticPageContent = {
    pageId,
    sections,
    updatedAt: new Date().toISOString(),
  };

  await fs.writeFile(filePath, JSON.stringify(content, null, 2));

  return content;
}

// ADMIN USER
export async function getAdminUser(): Promise<AdminUser | null> {
  await initializeIfNeeded();

  try {
    const data = await fs.readFile(ADMIN_FILE, 'utf-8');
    return JSON.parse(data) as AdminUser;
  } catch {
    return null;
  }
}

export async function createAdminUser(user: AdminUser): Promise<void> {
  await ensureDataDirs();
  await fs.writeFile(ADMIN_FILE, JSON.stringify(user, null, 2));
}

export async function updateAdminUser(user: AdminUser): Promise<void> {
  await ensureDataDirs();
  await fs.writeFile(ADMIN_FILE, JSON.stringify(user, null, 2));
}
