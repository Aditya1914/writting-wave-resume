# R Aditya Subramanyam - Portfolio

A modern, responsive portfolio website built with React, TypeScript, Vite, and Tailwind CSS. Features a dark/light theme, interactive canvas animations, and a polished neumorphic design system.

## Live Demo

[writting-wave-resume.vercel.app](https://writting-wave-resume.vercel.app/)

## Features

- **Responsive design** - Mobile-first approach with touch-optimized interactions
- **Dark / Light theme** - Toggle between themes with smooth transitions
- **Interactive canvas backgrounds** - Neural network grid in Projects, breathing grid in Profiles
- **Typing animation** - Character-by-character hero text with cycling designations
- **Project filtering** - Filter projects by category (Frontend, Full Stack, Mobile, Blockchain)
- **Tech stack carousel** - Animated display of technologies by category
- **Contact form** - Send messages directly via email
- **Smooth scrolling** - Custom eased scroll with active section tracking
- **Accessibility** - Skip-to-content, ARIA labels, keyboard navigation, semantic HTML

## Tech Stack

| Category | Technologies |
|----------|-------------|
| **Framework** | React 18, TypeScript |
| **Build** | Vite 5 (SWC) |
| **Styling** | Tailwind CSS 3, CSS Variables, Custom Design System |
| **Components** | shadcn/ui (Radix Primitives) |
| **Animation** | Framer Motion, Canvas API |
| **Routing** | React Router v6 |
| **Icons** | Lucide React, React Icons, Phosphor React |
| **Forms** | React Hook Form, Zod |
| **Linting** | ESLint 9, TypeScript-ESLint |

## Prerequisites

- **Node.js** >= 18 (recommended: 20 LTS)
- **npm** >= 9 (comes with Node.js)

If you use [nvm](https://github.com/nvm-sh/nvm):

```bash
nvm install    # reads .nvmrc and installs Node 20
nvm use        # switches to Node 20
```

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/Aditya1914/writting-wave-resume.git
cd writting-wave-resume

# 2. Install dependencies
npm install

# 3. Start the development server (runs on http://localhost:8080)
npm run dev

# 4. Open in your browser
#    http://localhost:8080
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server on port 8080 with HMR |
| `npm run build` | Production build to `dist/` |
| `npm run build:dev` | Development build (unminified, with source maps) |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

## Project Structure

```
├── public/                  # Static assets (favicon, robots.txt)
├── src/
│   ├── assets/              # Images and media
│   ├── components/
│   │   ├── ui/              # shadcn/ui primitives (button, card, dialog, etc.)
│   │   ├── Hero.tsx         # Hero section with typing animation
│   │   ├── Navigation.tsx   # Sticky nav with theme toggle
│   │   ├── TechStack.tsx    # Tech categories with carousel
│   │   ├── TechCarousel.tsx # Animated tech badge carousel
│   │   ├── Projects.tsx     # Project grid with filtering & canvas bg
│   │   ├── SideProjects.tsx # Shopify side project section
│   │   ├── Profiles.tsx     # LeetCode, GitHub, LinkedIn profiles
│   │   ├── Contact.tsx      # Contact form + info
│   │   ├── ThemeProvider.tsx # Dark/light theme context
│   │   ├── TypingAnimation.tsx
│   │   └── CyclingText.tsx
│   ├── hooks/               # Custom hooks (useIsMobile, useToast)
│   ├── lib/                 # Utilities (cn helper)
│   ├── pages/
│   │   ├── Index.tsx        # Main landing page
│   │   └── NotFound.tsx     # 404 page
│   ├── App.tsx              # Root component with providers
│   ├── main.tsx             # Entry point
│   └── index.css            # Design system (Tailwind + CSS variables)
├── index.html               # SPA shell with meta tags
├── package.json
├── tailwind.config.ts
├── vite.config.ts
├── tsconfig.json
└── .nvmrc                   # Node version (20)
```

## Dependencies

### Runtime

| Package | Purpose |
|---------|---------|
| `react`, `react-dom` | UI framework |
| `react-router-dom` | Client-side routing |
| `framer-motion` | Animations and transitions |
| `tailwind-merge`, `clsx`, `class-variance-authority` | Utility class management |
| `lucide-react`, `react-icons`, `phosphor-react` | Icons |
| `sonner`, `@radix-ui/react-toast` | Toast notifications |
| `react-hook-form`, `@hookform/resolvers`, `zod` | Form handling and validation |
| `embla-carousel-react` | Carousel component |
| `tailwindcss-animate` | Tailwind animation utilities |
| `@radix-ui/*` | Accessible UI primitives (shadcn/ui) |

### Dev

| Package | Purpose |
|---------|---------|
| `vite`, `@vitejs/plugin-react-swc` | Build tool with SWC transpiler |
| `typescript` | Type checking |
| `tailwindcss`, `postcss`, `autoprefixer` | CSS processing |
| `eslint`, `typescript-eslint` | Linting |
| `@tailwindcss/typography` | Prose styling plugin |

## Customization

- **Resume PDF** - Place your resume at `public/resume.pdf` so the "Download Resume" and "View Resume" buttons work.
- **Profile image** - Update the `PROFILE_IMAGE` URL in `src/components/Hero.tsx`.
- **Projects** - Edit the `projects` array in `src/components/Projects.tsx`.
- **Social links** - Update URLs in `Hero.tsx`, `Profiles.tsx`, and `Contact.tsx`.
- **Theme colors** - Modify CSS variables in `src/index.css` under `.dark` and `.light`.

## Deployment

Deployed on [Vercel](https://vercel.com). Any push to `main` triggers an automatic deployment.

To deploy manually:

```bash
npm run build        # outputs to dist/
npx vercel           # deploy with Vercel CLI
# or serve dist/ with any static host
```

## License

MIT

## Contact

- Email: aditya75871@gmail.com
- LinkedIn: [r-aditya-subramanyam](https://www.linkedin.com/in/r-aditya-subramanyam/)
- GitHub: [Aditya1914](https://github.com/Aditya1914)
- Twitter: [@builds_Aditya](https://x.com/builds_Aditya)
