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
