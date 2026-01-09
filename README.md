# SmartHR Next.js Conversion

This is a Next.js conversion of the SmartHR Bootstrap admin template, preserving the exact original design and functionality.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Copy Assets

**IMPORTANT**: You must copy the assets folder from the original template:

```bash
# From the original template directory
cp -r assets ../smarthr-nextjs/public/assets
```

Or on Windows PowerShell:
```powershell
Copy-Item -Path "assets" -Destination "..\smarthr-nextjs\public\assets" -Recurse
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
smarthr-nextjs/
├── app/                    # Next.js pages (App Router)
│   ├── dashboard/         # /dashboard route
│   ├── login/            # /login route
│   └── ...
├── components/
│   └── layout/           # Reusable layout components
├── public/
│   └── assets/           # Original assets (CSS, JS, images, fonts)
└── lib/                   # Utilities
```

## 🎨 Design Preservation

- ✅ Original CSS files are preserved and imported
- ✅ Original JavaScript functionality maintained
- ✅ Exact same colors, spacing, and layout
- ✅ All Bootstrap classes work as before
- ✅ jQuery and plugins function identically

## 📝 Converting Pages

Each HTML file becomes a Next.js page:

- `index.html` → `app/dashboard/page.tsx`
- `login.html` → `app/login/page.tsx`
- `employees.html` → `app/employees/page.tsx`

See `CONVERSION_GUIDE.md` for detailed instructions.

## ⚙️ Technologies

- **Next.js 14** (App Router)
- **TypeScript**
- **Bootstrap 5** (original)
- **jQuery** (original)
- **Tailwind CSS** (minimal, preflight disabled)

## 📋 Notes

- Original CSS takes precedence
- Tailwind is available but won't conflict
- All original functionality preserved
- No UI redesign - 100% identical to original

