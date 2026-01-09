# SmartHR Next.js Conversion Guide

## Project Structure

```
smarthr-nextjs/
├── app/                    # Next.js App Router pages
│   ├── dashboard/         # /dashboard → app/dashboard/page.tsx
│   ├── login/            # /login → app/login/page.tsx
│   └── ...
├── components/
│   └── layout/            # Reusable layout components
├── public/
│   └── assets/           # Copy entire assets folder here
└── lib/                   # Utilities and helpers
```

## Conversion Steps

### 1. Copy Assets
```bash
# Copy the entire assets folder from original to public/
cp -r template/assets public/assets
```

### 2. Convert HTML to Next.js Page

For each HTML file (e.g., `dashboard.html`):

1. Create folder: `app/dashboard/`
2. Create file: `app/dashboard/page.tsx`
3. Convert HTML structure:
   - Replace `<head>` with Next.js metadata
   - Convert HTML to JSX
   - Replace `href="page.html"` with `href="/page"`
   - Replace `<img src="assets/..."` with `<Image src="/assets/..."`
   - Use layout components for Header/Sidebar

### 3. Preserve Original Styling

- All original CSS files are imported in `app/globals.css`
- Do NOT modify original CSS
- Use original class names exactly as they are
- Tailwind is available but disabled preflight to avoid conflicts

### 4. JavaScript Functionality

- Original JS files are loaded via Script tags in layout
- jQuery and Bootstrap work as before
- Convert only if needed for React-specific features

## Key Pages to Convert First

1. ✅ `index.html` → `app/dashboard/page.tsx` (main dashboard)
2. ✅ `login.html` → `app/login/page.tsx`
3. `dashboard.html` → `app/super-admin/dashboard/page.tsx`
4. `employees.html` → `app/employees/page.tsx`
5. Continue with other pages...

## Notes

- Preserve exact HTML structure and classes
- Keep all original IDs and data attributes
- Maintain exact spacing and layout
- Do not redesign or improve UI

