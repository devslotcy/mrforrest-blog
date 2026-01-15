# MHForrest.com

A personal portal representing one mind operating across many execution layers.

This is NOT a blog, startup website, or marketing funnel. It is a calm, authoritative personal portal with a structured map of domains and a growing library of long-form thinking.

## System Architecture

### Technology Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Authentication**: NextAuth.js
- **Storage**: File-based JSON (simple, maintainable, version-controllable)
- **Deployment**: Vercel/Self-hosted

### Design Principles

- Calm, minimal, serious aesthetic
- Timeless design (no animations, no marketing UI)
- "Library / Research Lab / Command Centre" feel
- Performance-focused
- Clean, maintainable code

## Site Structure

### Public Pages (Locked - Do Not Add More)

1. **Home** (`/`) - Portal introduction
2. **About** (`/about`) - About MH Forrest
3. **Domains** (`/domains`) - Domains and roles
4. **Thinking** (`/thinking`) - Library of long-form writing
5. **ITZA** (`/itza`) - ITZA information
6. **Contact** (`/contact`) - Contact information

### Admin Panel

Protected routes requiring authentication:

- `/admin/login` - Admin authentication
- `/admin/thinking` - Manage thinking texts
- `/admin/thinking/new` - Create new text
- `/admin/thinking/edit/[id]` - Edit existing text
- `/admin/pages` - Edit static page content
- `/admin/pages/edit/[pageId]` - Edit specific page

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Setup

Create a `.env.local` file (already created):

```env
NEXTAUTH_SECRET=your-secret-key-change-this-in-production
NEXTAUTH_URL=http://localhost:3000

ADMIN_EMAIL=admin@mhforrest.com
ADMIN_PASSWORD=changeme
```

**Important**: Change these values in production!

### 3. Initialize Admin User

```bash
npm run setup-admin
```

This creates the admin user with credentials from `.env.local`.

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 5. Build for Production

```bash
npm run build
npm start
```

## Admin Workflow

### Adding a New Text

1. Navigate to [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
2. Login with admin credentials
3. Click "Thinking" in the navigation
4. Click "Create New Text"
5. Fill in the form:
   - **Title**: The display title
   - **Slug**: URL-safe identifier (auto-generated from title)
   - **Summary**: Short abstract (appears on index page)
   - **Body**: Long-form markdown content
   - **Order**: Lower numbers appear first (default: 0)
6. Click "Save"
7. Text appears on `/thinking` and is accessible at `/thinking/[slug]`

### Editing a Text

1. Go to `/admin/thinking`
2. Click "Edit" on any text
3. Modify fields
4. Click "Save"
5. Changes are immediately reflected on the public site

### Deleting a Text

1. Go to `/admin/thinking`
2. Click "Edit" on the text
3. Click "Delete" button
4. Confirm deletion

### Editing Static Page Content

1. Go to `/admin/pages`
2. Select a page to edit
3. Modify text content (HTML supported)
4. Click "Save"
5. Changes immediately reflected on the public site

## Data Storage

Content is stored in JSON files under `/data`:

```
/data
  /thinking
    - index.json          # All thinking texts
  /pages
    - home.json           # Home page content
    - about.json          # About page content
    - domains.json        # Domains page content
    - itza.json           # ITZA page content
    - contact.json        # Contact page content
  /auth
    - admin.json          # Admin user credentials
```

### Backup Strategy

Since content is file-based:

1. Commit `/data` to git (if desired)
2. Or exclude from git and back up separately
3. Easy to version control and migrate

Current setup: `/data` is in `.gitignore`

## Content Format

### Thinking Texts

Texts support full Markdown:

```markdown
# Heading

Paragraph text with **bold** and _italic_.

## Subheading

- List item 1
- List item 2

[Links](https://example.com) are supported.
```

### Static Pages

Static page content supports HTML for flexibility:

```html
<p>Intro paragraph</p>
<p>Second paragraph</p>
```

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import to Vercel
3. Set environment variables:
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL`
   - `ADMIN_EMAIL`
   - `ADMIN_PASSWORD`
4. Run setup script on first deploy or manually create admin user

### Self-Hosted

1. Build: `npm run build`
2. Set environment variables
3. Run: `npm start`
4. Use PM2 or similar for process management

## Security Notes

1. **Change default credentials** in production
2. **Use strong NEXTAUTH_SECRET** (generate with `openssl rand -base64 32`)
3. **HTTPS required** for production
4. Admin routes protected by NextAuth middleware
5. All API routes check authentication

## Maintenance

### Adding New Static Pages

**DON'T.** The structure is locked to 6 pages.

### Modifying Design

All styling is in:
- `app/globals.css` - Global styles
- Tailwind utility classes in components
- Design system uses Inter font

### Database Migration

If you later need a database:
1. The data models in `lib/types.ts` are ready
2. Replace `lib/storage.ts` with database calls
3. API routes remain the same
4. No frontend changes needed

## Scripts

- `npm run dev` - Development server
- `npm run build` - Production build
- `npm start` - Production server
- `npm run lint` - Run ESLint
- `npm run setup-admin` - Initialize admin user

## Architecture Decisions

### Why File-Based Storage?

- Simple and maintainable
- Version controllable
- No database overhead for small content volume
- Easy backups and migrations
- Perfect for single-author use case

### Why No Dates on Thinking Texts?

This is a **library**, not a blog. Content is timeless, not chronological.

### Why Locked Structure?

This site represents a specific conceptual framework. Adding pages would dilute the concept.

## Troubleshooting

### "Unauthorized" on Admin Routes

- Check that admin user is created (`npm run setup-admin`)
- Verify credentials in `.env.local`
- Clear cookies and try again

### Build Errors

- Run `npm install` to ensure dependencies
- Check Node.js version (18+)
- Clear `.next` folder: `rm -rf .next`

### Content Not Updating

- Admin panel changes are immediate
- Check `/data` directory for JSON files
- Verify file permissions

## Support

This is a custom build for MH Forrest. No public support.

For reference architecture questions, review:
- `lib/types.ts` - Data models
- `lib/storage.ts` - Storage layer
- `lib/auth.ts` - Authentication
- API routes in `app/api/admin/`

---

Built as a SYSTEM, not a demo.
