# SkillShikshya Dashboard

A **pixel-perfect, Figma-to-code** Next.js 16 web application implementing the **SkillShikshya** e-learning platform landing page and a full-featured User & Posts dashboard. Built with TypeScript, Tailwind CSS, Zustand, and Zod.

---

## ✨ Features

### 🎨 Landing Page (Figma Implementation)
- **SkillShikshya Journey Section** — A pixel-perfect feature section with four visually distinct cards arranged in a 2×2 grid, each with custom box shadows, background colors, and illustrated visuals.
- **Trending Courses Section** — A course listing section faithfully translated from Figma design specs.
- Navigation bar with a "Go to Dashboard" CTA button.

### 📊 User & Posts Dashboard
- **User List Page** — Fetches and displays users from the [JSONPlaceholder API](https://jsonplaceholder.typicode.com/users) with real-time search filtering.
- **User Detail Page** — Displays a user's post history with the ability to create new posts.
- **New Post Form** — Validated form using React Hook Form + Zod schema validation.
- **Persistent State** — New posts are stored in `localStorage` via Zustand's `persist` middleware and survive page refreshes.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js 16](https://nextjs.org/) | React framework with App Router |
| [TypeScript 5](https://www.typescriptlang.org/) | Static typing |
| [Tailwind CSS 4](https://tailwindcss.com/) | Utility-first styling |
| [Zustand 5](https://zustand-demo.pmnd.rs/) | Global state management |
| [React Hook Form 7](https://react-hook-form.com/) | Form state management |
| [Zod 4](https://zod.dev/) | Schema validation |
| [Lucide React](https://lucide.dev/) | Icon library |
| [clsx](https://github.com/lukeed/clsx) + [tailwind-merge](https://github.com/dcastil/tailwind-merge) | Conditional class utilities |
| [JSONPlaceholder](https://jsonplaceholder.typicode.com/) | Mock REST API |

---

## 📁 Project Structure

```
src/
├── app/                        # Next.js App Router pages
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Landing page (Journey + Trending Courses)
│   └── users/
│       ├── page.tsx            # User list page
│       └── [id]/
│           └── page.tsx        # Dynamic user detail page
│
├── components/
│   ├── FeatureCard.tsx         # Reusable feature card (Journey section)
│   ├── StatsCard.tsx           # Statistics card component
│   └── ui/
│       ├── Button.tsx          # Base button component
│       ├── Card.tsx            # Base card component
│       └── Input.tsx           # Base input component
│
├── features/
│   ├── landing/
│   │   ├── JourneySection.tsx        # SkillShikshya Journey feature section
│   │   └── TrendingCoursesSection.tsx # Trending courses section
│   ├── users/
│   │   └── UserList.tsx        # User listing with search
│   └── posts/
│       ├── UserPosts.tsx       # User's post list
│       └── PostForm.tsx        # New post form with validation
│
├── store/
│   └── useAppStore.ts          # Zustand store (posts, persisted to localStorage)
│
├── types/
│   └── index.ts                # Shared TypeScript interfaces (User, Post)
│
└── lib/
    └── utils.ts                # Utility helpers (cn, etc.)
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd temp-app

# Install dependencies
npm install
```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

---

## 📄 Pages Overview

| Route | Description |
|---|---|
| `/` | Landing page with the SkillShikshya Journey and Trending Courses sections |
| `/users` | Dashboard — searchable list of users fetched from JSONPlaceholder |
| `/users/[id]` | Individual user page with their posts and a new post form |

---

## 🗂️ State Management

Global state is managed with **Zustand** and persisted to `localStorage` using the `persist` middleware:

- `localPosts` — A map of `userId → Post[]` containing all locally created posts.
- `addPost(userId, post)` — Action to prepend a new post to a user's list.

State key in storage: `app-storage`

---

## ✅ Form Validation

The **New Post** form uses **React Hook Form** integrated with **Zod** for schema validation:

- `title` — Required string
- `body` — Required string

Validation errors are surfaced inline next to each field.

---

## 🎨 Design Notes

This project was built as a **Figma-to-code** exercise targeting pixel-perfect fidelity to the SkillShikshya design system:

- Feature cards use specific background colors (`#F45B5B`, `#5492A0`) and custom box-shadow values from Figma specs.
- The Journey section uses an exact grid layout with defined container dimensions and padding.
- Typography, spacing, and color tokens are matched directly from the Figma design file.

---

## 📦 Dependencies

```json
{
  "next": "16.2.3",
  "react": "19.2.4",
  "zustand": "^5.0.12",
  "zod": "^4.3.6",
  "react-hook-form": "^7.72.1",
  "@hookform/resolvers": "^5.2.2",
  "lucide-react": "^1.8.0",
  "clsx": "^2.1.1",
  "tailwind-merge": "^3.5.0"
}
```

---

## 📝 License

This project is for educational and demonstration purposes.
