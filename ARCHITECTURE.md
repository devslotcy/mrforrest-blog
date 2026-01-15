# MHForrest.com - System Architecture

## Overview

MHForrest.com is built as a **personal portal system** with strict conceptual boundaries. This document explains the architecture, design decisions, and implementation details.

---

## Core Principles

### 1. NOT a Blog
- No chronological feeds
- No date-based organization
- No RSS, categories, or tags
- Content is **timeless**, not time-bound

### 2. Locked Structure
- Exactly **6 public pages** (no more, no less)
- Structure represents a specific mental model
- Adding pages would dilute the concept

### 3. Single Author Model
- One admin user
- No multi-user complexity
- No roles, permissions, or collaboration features

### 4. Library Paradigm
- Thinking/Writing is an **expandable library**
- Texts are indexed, not streamed
- Manual ordering, not automatic sorting

---

## System Architecture

### Technology Choices

#### Next.js 14+ (App Router)
- Server-side rendering for performance
- Static generation where possible
- API routes for admin operations
- File-based routing

#### TypeScript
- Type safety throughout
- Clear interfaces for all data models
- Better maintainability

#### File-Based Storage
- Simple JSON files
- No database overhead
- Version controllable
- Easy backups and migrations
- Perfect for single-author, low-volume content

#### NextAuth.js
- Industry-standard authentication
- Simple credential provider
- Session management via JWT
- Protects admin routes via middleware

#### Tailwind CSS v4
- Utility-first styling
- Minimal, calm aesthetic
- Inter font for clean typography
- Prose plugin for reading typography

---

## Data Layer

### Storage Structure

```
/data
  /thinking
    - index.json              # Array of all ThinkingText entries
  /pages
    - home.json
    - about.json
    - domains.json
    - itza.json
    - contact.json
  /auth
    - admin.json              # Single admin user
```

### Data Models

#### ThinkingText
```typescript
{
  id: string;           // UUID
  slug: string;         // URL-safe identifier
  title: string;        // Display title
  summary: string;      // Short abstract
  body: string;         // Markdown content
  order: number;        // Manual ordering (lower = first)
  createdAt: string;    // ISO timestamp
  updatedAt: string;    // ISO timestamp
}
```

#### StaticPageContent
```typescript
{
  pageId: 'home' | 'about' | 'domains' | 'itza' | 'contact';
  sections: {
    [key: string]: string;  // Flexible content sections
  };
  updatedAt: string;
}
```

#### AdminUser
```typescript
{
  id: string;
  email: string;
  passwordHash: string;  // Bcrypt hashed
}
```

---

## Routing Structure

### Public Routes (Server-Rendered)
- `/` - Home page
- `/about` - About MH Forrest
- `/domains` - Domains and roles
- `/thinking` - Thinking library index
- `/thinking/[slug]` - Individual text page
- `/itza` - ITZA page
- `/contact` - Contact page

### Admin Routes (Protected)
- `/admin/login` - Authentication
- `/admin` - Dashboard (redirects to /admin/thinking)
- `/admin/thinking` - List all texts
- `/admin/thinking/new` - Create new text
- `/admin/thinking/edit/[id]` - Edit text
- `/admin/pages` - List static pages
- `/admin/pages/edit/[pageId]` - Edit page content

### API Routes
- `POST /api/admin/thinking` - Create text
- `PATCH /api/admin/thinking/[id]` - Update text
- `DELETE /api/admin/thinking/[id]` - Delete text
- `GET /api/admin/pages/[pageId]` - Get page content
- `PATCH /api/admin/pages/[pageId]` - Update page content
- `GET/POST /api/auth/[...nextauth]` - NextAuth handlers

---

## Security Model

### Authentication Flow
1. User navigates to `/admin/*` route
2. Middleware checks for valid session
3. If no session, redirect to `/admin/login`
4. Login page authenticates via NextAuth
5. On success, JWT token issued
6. Token stored in HTTP-only cookie
7. Subsequent requests validated via middleware

### Authorization
- All API routes check session via `getServerSession`
- Single admin user model (no role-based access)
- Admin routes protected by middleware
- Public routes have no authentication

### Password Security
- Bcrypt hashing (10 rounds)
- Passwords never stored in plain text
- Environment variable configuration
- Strong secret required for JWT signing

---

## Content Management Flow

### Creating a Text
1. Admin navigates to `/admin/thinking/new`
2. Fills form (title, summary, body, slug, order)
3. Client submits to `POST /api/admin/thinking`
4. API validates session
5. API generates UUID and timestamps
6. Text saved to `/data/thinking/index.json`
7. Redirect to `/admin/thinking`
8. Public site immediately reflects new text

### Editing a Text
1. Admin clicks "Edit" on text
2. Form pre-filled with existing data
3. Client submits to `PATCH /api/admin/thinking/[id]`
4. API updates entry in JSON file
5. Public site immediately reflects changes

### Deleting a Text
1. Admin clicks "Delete" in edit form
2. Confirmation dialog
3. Client submits to `DELETE /api/admin/thinking/[id]`
4. API removes entry from JSON file
5. Redirect to `/admin/thinking`

### Editing Static Pages
1. Admin navigates to `/admin/pages`
2. Selects page to edit
3. Form shows configurable sections
4. Client submits to `PATCH /api/admin/pages/[pageId]`
5. API updates page JSON file
6. Public page immediately reflects changes

---

## Design System

### Typography
- **Font**: Inter (Google Fonts)
- **Headings**: Medium weight, tight tracking
- **Body**: Regular weight, relaxed leading
- **Code**: Monospace for slugs and markdown

### Color Palette
- **Background**: White (`#ffffff`)
- **Text**: Near-black (`#171717`)
- **Borders**: Neutral 200 (`#e5e5e5`)
- **Accents**: Neutral 900 (`#171717`)

### Layout Principles
- Max width: 3xl-5xl (depending on context)
- Generous whitespace
- Clear hierarchy
- No clutter

### Components
- Minimal buttons (neutral palette)
- Clean form inputs
- Simple navigation
- No cards, badges, or decoration

---

## Performance Considerations

### Static Generation
- Public pages pre-rendered at build time
- `/thinking/[slug]` uses `generateStaticParams`
- Incremental Static Regeneration possible

### File-Based Storage Benefits
- No database queries
- Fast read operations
- Simple caching strategy
- No connection overhead

### Client-Side Behavior
- Minimal JavaScript
- No client-side routing for public site
- Admin panel uses client components where needed
- Form validation on client and server

---

## Deployment Strategy

### Environment Variables
```env
NEXTAUTH_SECRET=<strong-random-string>
NEXTAUTH_URL=<production-url>
ADMIN_EMAIL=<admin-email>
ADMIN_PASSWORD=<secure-password>
```

### Build Process
1. `npm run build` - Build Next.js app
2. Static pages pre-rendered
3. API routes compiled
4. Middleware configured

### Hosting Options

#### Vercel (Recommended)
- Zero-config deployment
- Automatic HTTPS
- Environment variable management
- Serverless functions for API routes

#### Self-Hosted
- Node.js server required
- Reverse proxy (nginx) recommended
- SSL certificate needed
- PM2 for process management

### Data Persistence
- `/data` directory must persist across deployments
- Either:
  - Commit to git (if private repo)
  - Mount persistent volume
  - Sync with external storage

---

## Maintenance & Evolution

### Adding Content
- Use admin panel exclusively
- No need to touch code
- Changes immediate

### Modifying Design
- Edit `app/globals.css` for global styles
- Update component classes for local changes
- Tailwind utilities for rapid iteration

### Schema Evolution
- Data models in `lib/types.ts`
- Storage layer in `lib/storage.ts`
- Can migrate to database later if needed

### Future Enhancements (If Needed)
- Full-text search on thinking texts
- Markdown preview in admin
- Image upload capability
- Export/import functionality
- Analytics (privacy-respecting)

**Note**: Only add features that align with the core concept.

---

## Testing Strategy

### Manual Testing Checklist
- [ ] Admin login/logout
- [ ] Create new thinking text
- [ ] Edit existing text
- [ ] Delete text
- [ ] Edit static page content
- [ ] View public pages
- [ ] Navigation between pages
- [ ] Markdown rendering
- [ ] Responsive design
- [ ] Build and deploy

### Production Readiness
- [ ] Change default admin password
- [ ] Set strong NEXTAUTH_SECRET
- [ ] Configure NEXTAUTH_URL
- [ ] Test on production domain
- [ ] Verify HTTPS
- [ ] Back up `/data` directory
- [ ] Test admin workflow end-to-end

---

## Constraints & Rules

### DO NOT
- Add more public pages
- Convert to a blog format
- Add multi-user support
- Add social features
- Add animations or marketing UI
- Make chronological by default
- Add unnecessary features

### DO
- Keep it simple
- Maintain calm aesthetic
- Preserve conceptual integrity
- Focus on reading experience
- Ensure admin workflow is seamless

---

## File Structure Reference

```
/app
  /admin
    /login              # Admin authentication
    /thinking           # Thinking management
    /pages              # Page content editing
  /api
    /admin              # Admin API routes
    /auth               # NextAuth routes
  /thinking
    /[slug]             # Individual text pages
  layout.tsx            # Root layout with header/footer
  page.tsx              # Home page
  globals.css           # Global styles

/components
  /admin                # Admin-specific components
  Header.tsx            # Public header
  Footer.tsx            # Public footer

/lib
  types.ts              # Data models
  storage.ts            # File-based storage layer
  auth.ts               # Authentication utilities
  utils.ts              # General utilities

/scripts
  setup-admin.ts        # Admin user initialization

/data                   # Content storage (gitignored)
  /thinking
  /pages
  /auth
```

---

## Conclusion

MHForrest.com is intentionally constrained. Every limitation is a design decision. The system is built to support one specific use case: a personal portal for structured, long-form thinking.

This is not a CMS. This is not a blog platform. This is not a framework.

This is a **system** for **one mind** operating across **many layers**.

Maintain the integrity of this concept.
