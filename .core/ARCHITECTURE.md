# Codebase Architecture
*A live map of the codebase structure and core components.*
## Directory Structure
- `/` - Root directory
- `/.core/` - AI Memory and system instructions
- `/src/` - Application source code
  - `/src/components/` - React components
  - `/src/App.tsx` - Main application component & routing state
  - `/src/main.tsx` - Application entry point
  - `/src/data.ts` - Mock data and content
  - `/src/types.ts` - TypeScript interfaces
- `/public/` - Static assets

## Core Components
- **App.tsx**: Manages the main state (`activeTab`) to switch between different views (Home, About, Facilities, Gallery, Contact, Admissions).
- **Vite Setup**: The project is built using Vite (`vite.config.ts`).
- **Tailwind CSS**: Styles are managed by Tailwind CSS (`@tailwindcss/vite` plugin and `src/index.css`).
