# 📦 Next.js 13 Project

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

----------------

## 🚀 Getting Started

Run the development server:

```bash
npm run dev
```

Open your browser and visit [http://localhost:3000](http://localhost:3000) to view the app.

---

## 📝 Commit Message Convention

Use clear and descriptive commit messages. Below is a list of acceptable commit types:

| Type       | Description                                            |
| ---------- | ------------------------------------------------------ |
| `feat`     | A new feature                                          |
| `fix`      | A bug fix                                              |
| `chore`    | Maintenance tasks (e.g. updating dependencies)         |
| `refactor` | Code changes that neither fix bugs nor add features    |
| `docs`     | Changes to documentation (e.g. README updates)         |
| `style`    | Code formatting changes (whitespace, semicolons, etc.) |
| `test`     | Adding or updating tests                               |
| `perf`     | Performance improvements                               |
| `ci`       | Continuous integration changes                         |
| `build`    | Changes that affect the build system or dependencies   |
| `revert`   | Reverts a previous commit                              |

### ✅ Good Examples

```bash
feat: improve performance with lazy load implementation for images
chore: update npm dependency to latest version
fix: prevent form submission bug on contact page
docs: update client contact info in footer section
```

### ❌ Bad Examples

```bash
fixed bug on landing page
Changed style
oops
I think I fixed it this time?
(empty message)
```

---

## 📁 Folder Structure (Next.js 13 – App Router)

```
my-next13-app/
├── app/                      # App Router directory
│   ├── (marketing)/          # Public-facing pages
│   │   ├── page.tsx
│   │   └── about/
│   │       └── page.tsx
│   ├── (dashboard)/          # Protected user dashboard
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── settings/
│   │       └── page.tsx
│   ├── api/                  # Route handlers (replaces /pages/api)
│   │   └── auth/route.ts
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Root page
│   └── globals.css           # Global styles
│
├── components/              # Reusable UI components
│   ├── ui/                  # Base UI elements
│   ├── layout/              # Header, Footer, Sidebar, etc.
│   └── common/              # Shared components
│
├── lib/                     # Utilities and third-party clients
│   ├── prisma.ts
│   └── auth.ts
│
├── services/                # API abstraction, data fetching
│   └── userService.ts
│
├── types/                   # Global TypeScript types
│   └── index.ts
│
├── constants/               # App-wide constants
│   └── roles.ts
│
├── middleware.ts            # Middleware logic
├── tailwind.config.ts       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
├── next.config.js           # Next.js configuration
└── package.json             # Project manifest
```

---

## 📌 Notes

* **`app/`**: Built using the new App Router. Directories map to routes. Use `layout.tsx`, `page.tsx`, `error.tsx`, and `loading.tsx` to control rendering behavior.
* **`components/`**: Split into reusable UI, layout elements, and shared components.
* **`lib/`**: Utility functions and wrappers like Prisma, authentication, etc.
* **`services/`**: Encapsulates data fetching logic, useful with SWR or React Query.
* **`types/`**: Central place for defining and reusing global TypeScript types.
* **Route groups** like `(marketing)/` or `(dashboard)/` allow separation of concerns without affecting the URL structure.



