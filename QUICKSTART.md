# Quick Start Guide

## Immediate Setup (5 minutes)

### 1. The system is already initialized!

Admin user has been created with:
- **Email**: `admin@mhforrest.com`
- **Password**: `changeme`

### 2. Start the development server

```bash
npm run dev
```

### 3. Access the site

- **Public site**: [http://localhost:3000](http://localhost:3000)
- **Admin panel**: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)

### 4. Login to admin

Use the credentials above to access the admin panel.

---

## First Steps

### Add Your First Thinking Text

1. Go to [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
2. Login with admin credentials
3. Click "Thinking" in the navigation
4. Click "Create New Text"
5. Fill in:
   - **Title**: "Example Text"
   - **Slug**: (auto-generated as "example-text")
   - **Summary**: "A short summary of this text"
   - **Body**:
     ```markdown
     # Introduction

     This is an example thinking text.

     ## Key Points

     - Point one
     - Point two

     Read more about this topic...
     ```
   - **Order**: 0
6. Click "Save"
7. Visit [http://localhost:3000/thinking](http://localhost:3000/thinking) to see your text
8. Click through to see the full reading page

### Edit Static Page Content

1. In admin panel, click "Pages"
2. Click "Edit" next to "Home"
3. Modify the intro text:
   ```html
   <p>Welcome to my personal portal.</p>
   <p>A structured map of domains and a library of long-form thinking.</p>
   ```
4. Click "Save"
5. Visit [http://localhost:3000](http://localhost:3000) to see changes

---

## Production Deployment

### Change Credentials First!

1. Edit `.env.local`:
   ```env
   NEXTAUTH_SECRET=<generate with: openssl rand -base64 32>
   NEXTAUTH_URL=https://yourdomain.com
   ADMIN_EMAIL=your-real-email@domain.com
   ADMIN_PASSWORD=your-secure-password
   ```

2. Remove old admin user:
   ```bash
   rm -rf data/auth
   ```

3. Create new admin user:
   ```bash
   npm run setup-admin
   ```

### Deploy to Vercel

1. Push to GitHub
2. Import project in Vercel
3. Set environment variables in Vercel dashboard
4. Deploy!
5. After first deployment, run setup script via Vercel CLI or manually create admin user

---

## Common Tasks

### Preview a Text Before Publishing
Just create it in admin. It's immediately live. If you want drafts, keep them in a separate document outside the system.

### Change the Order of Texts
Edit the text and change the "Order" field. Lower numbers appear first.

### Delete a Text
Edit the text and click "Delete" button at the bottom.

### Backup Your Content
```bash
# Create a backup
cp -r data data-backup-$(date +%Y%m%d)

# Or commit to git
git add data
git commit -m "Backup content"
```

### Update Site Content
Everything is editable through `/admin/pages`. The structure is locked, but all text is yours to customize.

---

## Troubleshooting

### Can't login?
- Verify credentials in `.env.local`
- Ensure admin user was created: `npm run setup-admin`
- Clear browser cookies

### Changes not showing?
- Hard refresh (Cmd+Shift+R / Ctrl+Shift+R)
- Check `/data` directory for JSON files
- Restart dev server

### Build fails?
```bash
rm -rf .next node_modules
npm install
npm run build
```

---

## What Next?

1. **Customize content** - Edit all static pages via admin
2. **Add your texts** - Build your library of thinking
3. **Refine the design** - Tweak `app/globals.css` if needed
4. **Deploy** - Push to production when ready

---

## Important Notes

- **This is NOT a blog**. Don't treat it like one.
- **The structure is locked**. Six pages, no more.
- **Keep it minimal**. Resist feature creep.
- **One author only**. This system is for you alone.

---

## Support Files

- `README.md` - Full documentation
- `ARCHITECTURE.md` - System architecture deep dive
- This file - Quick start guide

---

**Built as a SYSTEM, not a demo.**

Get started now!
