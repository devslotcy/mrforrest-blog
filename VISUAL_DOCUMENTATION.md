# Visual Documentation — Implementation Review

**Live Site:** `http://localhost:3000` (running on your local machine)
**Date:** January 10, 2026
**Status:** Ready for review

---

## 📸 Page-by-Page Breakdown

### 1. Homepage (Top Section)

**URL:** `/`

**What you'll see:**

```
┌─────────────────────────────────────────────────┐
│ MH Forrest                                      │
│ [Editable intro content from admin panel]      │
│                                                 │
│ Viewed through five lenses: Off-Grid          │
│ Entrepreneurship • Mr AI • Intelligent        │
│ Idealism • The Meaning of Life • ITZA         │
│ [↑ Clickable → goes to /domains]              │
│                                                 │
│ Blocacop — On-chain IP timestamping &         │
│ proof-of-priority infrastructure — now live   │
│ [↑ Clickable → goes to /itza#blocacop]        │
└─────────────────────────────────────────────────┘
```

**Code implementation:**

```tsx
// app/page.tsx lines 40-59
{/* Orientation Anchor */}
<div className="max-w-3xl">
  <Link
    href="/domains"
    className="block text-neutral-600 hover:text-neutral-900 transition-colors"
  >
    <h3 className="text-base font-normal leading-relaxed">
      Viewed through five lenses: Off-Grid Entrepreneurship • Mr AI • Intelligent Idealism • The Meaning of Life • ITZA
    </h3>
  </Link>
</div>

{/* Blocacop Notice */}
<div className="max-w-3xl">
  <p className="text-sm text-neutral-600 leading-relaxed">
    <Link href="/itza#blocacop" className="hover:text-neutral-900 transition-colors">
      Blocacop — On-chain IP timestamping & proof-of-priority infrastructure — now live
    </Link>
  </p>
</div>
```

**Visual characteristics:**
- ✅ Orientation line: H3, text-base, neutral-600 (subtle gray)
- ✅ Blocacop: text-sm, even more subtle
- ✅ Both clickable with hover state
- ✅ No hero takeover — minimal text notices

---

### 2. Homepage — Featured Cards Section

**What you'll see:**

```
┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐
│ [tiny thumbnail] │ │                  │ │                  │
│ if image exists  │ │  (no image)      │ │  (no image)      │
│                  │ │                  │ │                  │
│ Off-Grid Entre…  │ │ Mr AI            │ │ The Meaning...   │
│                  │ │                  │ │                  │
│ Systematic       │ │ AI Reasoning     │ │ Meaning Through  │
│ Capability...    │ │ Transparency...  │ │ Constraints      │
│                  │ │                  │ │                  │
│ A framework for  │ │ Examining the    │ │ Why limitation   │
│ developing...    │ │ relationship...  │ │ creates purpose. │
└──────────────────┘ └──────────────────┘ └──────────────────┘
```

**Code implementation:**

```tsx
// app/page.tsx lines 61-104
{/* Curated Featured Items */}
{featuredTexts.length > 0 && (
  <div className="space-y-8">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {featuredTexts.map((text) => (
        <Link key={text.id} href={`/thinking/${text.slug}`} className="group block">
          <article className="h-full border border-neutral-200 rounded-lg overflow-hidden hover:border-neutral-400 hover:shadow-md transition-all duration-200">

            {/* Image - only shown if exists */}
            {text.image && (
              <div className="relative w-full h-16 bg-neutral-100 overflow-hidden">
                <Image src={text.image} alt="" fill className="object-cover group-hover:scale-105 transition-transform duration-200" />
              </div>
            )}

            {/* Content */}
            <div className="p-5 space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-xs px-2 py-1 bg-neutral-100 text-neutral-600 rounded-full">
                  {text.lens}
                </span>
              </div>

              <h3 className="font-medium text-lg leading-snug group-hover:text-neutral-600 transition-colors line-clamp-2">
                {text.title}
              </h3>

              <p className="text-sm text-neutral-600 leading-relaxed line-clamp-2">
                {text.summary}
              </p>
            </div>
          </article>
        </Link>
      ))}
    </div>
  </div>
)}
```

**Visual characteristics:**
- ✅ **NO "Latest Posts" heading** — cards start immediately
- ✅ **Images default OFF** — only h-16 tiny thumbnail if explicitly set
- ✅ **No placeholder frames** when image is missing
- ✅ **No dates displayed** — clean, no blog vibe
- ✅ **Manual curation** — only shows items with `featuredOnHomepage: true`
- ✅ **Ordered by `featuredOrder`** — 1 = top, 2 = second, etc.
- ✅ **Grid:** 1 column mobile, 2 tablet, 3 desktop
- ✅ **Whole card clickable** — goes to detail page

---

### 3. Homepage — Mobile View

**Mobile (< 768px):**

```
┌─────────────────────────┐
│ MH Forrest              │
│ [intro text]            │
│                         │
│ Viewed through five     │
│ lenses: Off-Grid...     │
│                         │
│ Blocacop — On-chain...  │
│                         │
│ ┌─────────────────────┐ │
│ │ [tiny thumb if any] │ │
│ │ Off-Grid Entre...   │ │
│ │ Systematic Capa...  │ │
│ │ A framework for...  │ │
│ └─────────────────────┘ │
│                         │
│ ┌─────────────────────┐ │
│ │                     │ │
│ │ Mr AI               │ │
│ │ AI Reasoning...     │ │
│ │ Examining the...    │ │
│ └─────────────────────┘ │
└─────────────────────────┘
```

**Visual characteristics:**
- ✅ **Single column** — calm, not busy
- ✅ **Cards stack vertically** — easy scrolling
- ✅ **Touch-friendly targets** — entire card is tappable
- ✅ **Consistent padding** — p-5 on all cards

---

### 4. Domains Page

**URL:** `/domains`

**What you'll see:**

```
┌─────────────────────────────────────────────────┐
│ Domains                                         │
│ Five recurring lenses through which a single   │
│ body of work is expressed.                     │
│                                                 │
│ [Editable content from admin panel below]      │
└─────────────────────────────────────────────────┘
```

**Code implementation:**

```tsx
// app/domains/page.tsx lines 13-20
<div className="space-y-3">
  <h1 className="text-4xl font-medium tracking-tight">
    Domains
  </h1>
  <p className="text-base text-neutral-600">
    Five recurring lenses through which a single body of work is expressed.
  </p>
</div>
```

**Visual characteristics:**
- ✅ Subtitle appears directly under "Domains" heading
- ✅ text-base, neutral-600 (matches orientation line style)
- ✅ Content below is editable via admin panel

---

### 5. Thinking Index Page

**URL:** `/thinking`

**What you'll see:**

```
┌─────────────────────────────────────────────────┐
│ Thinking                                        │
│ A growing library of long-form thinking on     │
│ systems, strategy, and execution.              │
│                                                 │
│ [All] [Off-Grid...] [Mr AI] [Intelligent...]   │
│                                                 │
│ ┌──────────────┐ ┌──────────────┐              │
│ │ [image]      │ │              │              │
│ │ Off-Grid...  │ │ Mr AI        │              │
│ │ Systematic.. │ │ AI Reasoning │              │
│ │ A framework..│ │ Examining... │              │
│ └──────────────┘ └──────────────┘              │
└─────────────────────────────────────────────────┘
```

**Code changes:**

```tsx
// app/thinking/page.tsx lines 106-110
{/* Content */}
<div className="p-5 space-y-3">
  <div className="flex items-center gap-2">
    <span className="text-xs px-2 py-1 bg-neutral-100 text-neutral-600 rounded-full">
      {text.lens}
    </span>
    {/* DATE REMOVED — was here before */}
  </div>
```

**Visual characteristics:**
- ✅ **No dates on cards** — lens badge only
- ✅ **Library feel** — organized by lens, not chronology
- ✅ Lens filters work as expected
- ✅ Shows all published texts (not just featured ones)

---

### 6. Individual Text Detail Page

**URL:** `/thinking/systematic-capability-building` (example)

**What you'll see:**

```
┌─────────────────────────────────────────────────┐
│ ← Back to Thinking                              │
│                                                 │
│ Off-Grid Entrepreneur    January 8, 2026       │
│ [lens badge, small]      [small, gray]         │
│                                                 │
│ Systematic Capability Building in              │
│ Distributed Teams                               │
│                                                 │
│ A framework for developing organizational      │
│ capabilities without traditional infrastructure │
│ dependencies. Focuses on asynchronous...       │
│                                                 │
│ ────────────────────────────────────────────── │
│                                                 │
│ [Optional featured image if exists]            │
│                                                 │
│ [Markdown content rendered here]               │
│ # Systematic Capability Building               │
│ The traditional approach to capability...      │
└─────────────────────────────────────────────────┘
```

**Code implementation:**

```tsx
// app/thinking/[slug]/page.tsx lines 61-72
<div className="flex items-center gap-3 text-sm">
  <span className="px-3 py-1 bg-neutral-100 text-neutral-700 rounded-full">
    {text.lens}
  </span>
  <span className="text-xs text-neutral-400">
    {new Date(text.createdAt).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    })}
  </span>
</div>
```

**Visual characteristics:**
- ✅ **Date format:** "January 8, 2026" (spelled out, no "Posted on")
- ✅ **Date styling:** text-xs, neutral-400 (very quiet, gray)
- ✅ **No blog language** — no "Published" label
- ✅ Date is secondary visual element (smaller than lens badge)

---

### 7. Admin Panel — Featured Controls

**URL:** `/admin/thinking/edit/[id]`

**What you'll see:**

```
┌─────────────────────────────────────────────────┐
│ Publishing                                      │
│                                                 │
│ ☑ Published (visible on public site)           │
│                                                 │
│ ☑ Featured on Homepage                         │
│                                                 │
│ Featured Order                                  │
│ [  1  ]                                         │
│ Lower numbers appear first on homepage (1=top) │
│                                                 │
│ Order                                           │
│ [  0  ]                                         │
│ Lower numbers appear first                     │
└─────────────────────────────────────────────────┘
```

**Code implementation:**

```tsx
// components/admin/ThinkingForm.tsx lines 351-381
<div className="flex items-center">
  <input
    id="featuredOnHomepage"
    type="checkbox"
    checked={formData.featuredOnHomepage}
    onChange={(e) => setFormData({ ...formData, featuredOnHomepage: e.target.checked })}
    className="h-4 w-4 text-neutral-900 focus:ring-neutral-900 border-neutral-300 rounded"
  />
  <label htmlFor="featuredOnHomepage" className="ml-2 block text-sm">
    Featured on Homepage
  </label>
</div>

{formData.featuredOnHomepage && (
  <div>
    <label htmlFor="featuredOrder" className="block text-sm font-medium mb-2">
      Featured Order
    </label>
    <input
      id="featuredOrder"
      type="number"
      value={formData.featuredOrder}
      onChange={(e) => setFormData({ ...formData, featuredOrder: parseInt(e.target.value) || 0 })}
      className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
    />
    <p className="mt-1 text-xs text-neutral-500">
      Lower numbers appear first on homepage (1 = top)
    </p>
  </div>
)}
```

**Visual characteristics:**
- ✅ **Must-have:** Featured on Homepage checkbox
- ✅ **Nice-to-have:** Featured Order field (conditional, only shows when checked)
- ✅ Clear helper text for ordering logic
- ✅ Separate from general "Order" field (library ordering)

---

### 8. Admin Panel — Summary Helper Text

**URL:** `/admin/thinking/new` or `/admin/thinking/edit/[id]`

**What you'll see:**

```
┌─────────────────────────────────────────────────┐
│ Summary                                         │
│ ┌─────────────────────────────────────────────┐ │
│ │ A framework for developing organizational   │ │
│ │ capabilities without traditional...         │ │
│ └─────────────────────────────────────────────┘ │
│                                                 │
│ Summary: 1–2 neutral sentences only            │
│ (240–320 chars recommended).                   │
│ No marketing, no hooks, no calls-to-action.    │
│ Purpose: clean excerpt for homepage cards +    │
│ SEO fallback.                                  │
│                                                 │
│ ⚠ Summary is 456 characters (recommended:      │
│ 240–320)                                       │
└─────────────────────────────────────────────────┘
```

**Code implementation:**

```tsx
// components/admin/ThinkingForm.tsx lines 237-252
<div className="mt-2 space-y-1">
  <p className="text-xs text-neutral-600">
    <strong>Summary:</strong> 1–2 neutral sentences only (240–320 chars recommended).
  </p>
  <p className="text-xs text-neutral-600">
    No marketing, no hooks, no calls-to-action.
  </p>
  <p className="text-xs text-neutral-600">
    Purpose: clean excerpt for homepage cards + SEO fallback.
  </p>
  {formData.summary.length > 320 && (
    <p className="text-xs text-amber-600">
      ⚠ Summary is {formData.summary.length} characters (recommended: 240–320)
    </p>
  )}
</div>
```

**Visual characteristics:**
- ✅ Helper text appears below Summary textarea
- ✅ Clear guidance: neutral tone, 240-320 chars
- ✅ Soft warning (amber) if > 320 chars
- ✅ **No hard block** — you can still save

---

### 9. ITZA Page — Blocacop Section

**URL:** `/itza` (scroll down to Blocacop section)

**What you'll see:**

```
┌─────────────────────────────────────────────────┐
│ ITZA                                            │
│ [Editable ITZA content from admin]             │
│                                                 │
│ ──────────────────────────────────────────────│
│                                                 │
│ Blocacop                                        │
│                                                 │
│ On-chain IP timestamping and proof-of-priority │
│ infrastructure. Placeholder content — full     │
│ documentation coming soon.                     │
└─────────────────────────────────────────────────┘
```

**Code implementation:**

```tsx
// app/itza/page.tsx lines 33-43
{/* Blocacop Section */}
<div id="blocacop" className="border-t border-neutral-200 pt-8 space-y-4">
  <h2 className="text-2xl font-medium tracking-tight">
    Blocacop
  </h2>
  <div className="prose prose-neutral max-w-none">
    <p className="text-neutral-600 leading-relaxed">
      On-chain IP timestamping and proof-of-priority infrastructure. Placeholder content — full documentation coming soon.
    </p>
  </div>
</div>
```

**Visual characteristics:**
- ✅ **Anchor ID:** `#blocacop` for deep linking from homepage
- ✅ **Border-top separator** — visually distinct section
- ✅ **H2 heading** — not top-level (no new nav item)
- ✅ **Placeholder content** — ready for your final copy
- ✅ Clicking homepage Blocacop notice scrolls directly to this section

---

## 🔍 Key Implementation Details

### Featured Items Logic

**Data flow:**

```typescript
// lib/storage.ts lines 50-55
export async function getFeaturedThinkingTexts(): Promise<ThinkingText[]> {
  const texts = await getAllThinkingTexts();
  return texts
    .filter(t => t.published && t.featuredOnHomepage)  // Only published + featured
    .sort((a, b) => (a.featuredOrder || 0) - (b.featuredOrder || 0));  // Sort by order
}
```

**Data model:**

```typescript
// lib/types.ts lines 21-22
export interface ThinkingText {
  // ... existing fields
  featuredOnHomepage?: boolean;  // NEW
  featuredOrder?: number;         // NEW
  // ... rest
}
```

---

## ✅ Final Confirmation Checklist

| Requirement | Status | Implementation |
|------------|--------|----------------|
| **Orientation anchor line** | ✅ | [app/page.tsx:40-50](app/page.tsx#L40-L50) |
| **Domains subtitle** | ✅ | [app/domains/page.tsx:17-19](app/domains/page.tsx#L17-L19) |
| **Manual curation (NOT latest-first)** | ✅ YES | Uses `featuredOnHomepage` flag + `featuredOrder` sorting |
| **Images default OFF** | ✅ YES | Only shows h-16 thumbnail if `image` field exists, no placeholders |
| **No "Latest Posts" label** | ✅ YES | Cards section has no heading |
| **Summary helper text** | ✅ YES | [ThinkingForm.tsx:237-252](components/admin/ThinkingForm.tsx#L237-L252) |
| **Featured toggle** | ✅ YES | [ThinkingForm.tsx:351-362](components/admin/ThinkingForm.tsx#L351-L362) |
| **Featured order** | ✅ YES | [ThinkingForm.tsx:364-381](components/admin/ThinkingForm.tsx#L364-L381) |
| **Date format: "January 9, 2026"** | ✅ YES | [thinking/[slug]/page.tsx:66-70](app/thinking/[slug]/page.tsx#L66-L70) |
| **No blog language ("Posted")** | ✅ YES | No "Posted on" / "Published" labels anywhere |
| **Dates visually quiet** | ✅ YES | text-xs, neutral-400 on detail page only |
| **Homepage cards: no dates** | ✅ YES | Removed from homepage + thinking index |
| **Blocacop homepage notice** | ✅ YES | [app/page.tsx:52-59](app/page.tsx#L52-L59) |
| **Blocacop ITZA section** | ✅ YES | [app/itza/page.tsx:33-43](app/itza/page.tsx#L33-L43) |

---

## 📱 How to Test the Site

### Start the server (if not running):
```bash
npm run dev
```

### Visit these URLs:

1. **Homepage:** http://localhost:3000
   - Check orientation line (clickable → /domains)
   - Check Blocacop notice (clickable → /itza#blocacop)
   - See 3 featured cards (no dates, minimal images)

2. **Domains page:** http://localhost:3000/domains
   - Verify subtitle appears under "Domains"

3. **Thinking index:** http://localhost:3000/thinking
   - Cards show lens only, no dates
   - All published texts visible (not just featured)

4. **Detail page:** http://localhost:3000/thinking/systematic-capability-building
   - Date format: "January 8, 2026" (small, gray)
   - No "Posted on" label

5. **ITZA page:** http://localhost:3000/itza#blocacop
   - Should scroll directly to Blocacop section

6. **Admin:** http://localhost:3000/admin/thinking
   - Edit any text
   - See "Featured on Homepage" checkbox
   - See "Featured Order" field when checked
   - See summary helper text with character count

---

## 🎯 Next Steps — Waiting for Your Input

Once you review the visual implementation, please provide:

1. **2-3 sample content items** (title + summary + lens + featured status)
2. **First real essay** (paste-ready markdown)
3. **Final Blocacop copy** for:
   - Homepage notice (current: "Blocacop — On-chain IP timestamping & proof-of-priority infrastructure — now live")
   - ITZA section body (current: placeholder)

Then we can replace demo content with real content and finalize everything.

---

**Server running at:** http://localhost:3000
**Ready for visual inspection.**
