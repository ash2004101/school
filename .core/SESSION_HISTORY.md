# Session & Development History
*A memory bank of major features, bug fixes, and architectural decisions.*

## 2026-06-13 - Initialization
- **Action**: Initialized the `.core` AI memory system.
- **Reasoning**: To maintain strict context, rules, and tracking across long development sessions.

## Template for future entries:
### [Date] - [Feature/Bugfix Name]
- **Changes Made**: 
- **Architectural Decisions**: 
- **Known Issues/Next Steps**: 

### 2026-06-13 - UI Refinements & Page Reductions
- **Changes Made**: Removed the "Visit CBSE School" button and modal from `HomeView.tsx`. Removed the dark gradient overlay from the hero background video. Applied a soft radial gradient centered perfectly behind the hero text along with deep CSS drop-shadows. Completely removed the dedicated `AdmissionsView` page, its associated route/tab, and the "Apply Online Now" button from the lower home CTA section. Removed the simulated 'Inquiry Tracking Dashboard' from the `ContactView` and updated the form to simply alert on success. Replaced the dummy static visual map with a live Google Maps embed and relocated it to a prominent, full-width section spanning the entire bottom of the Contact page layout. Combined the four individual Institutional Desk Details cards into a single cohesive list container. Removed the "Reach Out Today" chip from the Contact Header. Removed the simulated 'Parent Photo Shared Channel' upload panel entirely from the Gallery page. Updated the "About Our Institution" hero banner to use a new local school image (`about-hero.jpg`).
- **Architectural Decisions**: Streamlined the application focus exclusively to the Matriculation branch. Brightened the hero section and adopted a center-aligned, minimalist modern aesthetic relying on soft shadows rather than hard background boxes for text legibility. Consolidated the admissions flow by routing all remaining "Apply Now" and "Admissions" CTA buttons directly to the `ContactView`, which natively handles 'Admissions Inquiry' requests. Simplified the contact form submission process. Improved real-world utility and layout hierarchy by adopting a full-width, center-aligned Google Maps container instead of cramming it into a sidebar. Cleaned up the left sidebar by adopting a unified 'tab bar' style list layout for the contact info. Removed all dummy simulation functionality (inquiry trails, parent photo uploads) to finalize a production-ready interface.
- **Known Issues/Next Steps**: None.

### 2026-06-13 - Fix Layout Alignment & Bento Grid Placement
- **Changes Made**: Updated `Header.tsx` so the top social strip and the main navigation bar use the `max-w-[1200px] px-6` container. Lowered the bento grid in `HomeView.tsx` by reducing the negative margin from `-mt-20` to `-mt-6`.
- **Architectural Decisions**: Standardized the responsive container width to exactly `1200px` with `px-6` across all major sections. Kept a slight 24px overlap (`-mt-6`) for the bento grid over the hero video to maintain a modern look without obstructing the video content.
- **Known Issues/Next Steps**: None.

### 2026-06-13 - Update Hero Background Video
- **Changes Made**: Copied `lv_0_20260611162858.mp4` to `public/hero-video.mp4` and updated `src/components/HomeView.tsx` to play this new file in the hero background.
- **Architectural Decisions**: Continued the pattern of storing static media in `public/` and referencing them via absolute paths.
- **Known Issues/Next Steps**: None.

### 2026-06-13 - Add Website Logo
- **Changes Made**: Moved `logo.jpeg` from the root directory to `public/logo.jpeg`. Updated `src/components/Header.tsx` to display the actual logo image instead of a generic icon.
- **Architectural Decisions**: Static assets like logos are stored in the `public/` folder to be easily served by Vite and referenced directly via absolute path (`/logo.jpeg`).
- **Known Issues/Next Steps**: None.

### 2026-06-13 - Update .core with Project Context
- **Changes Made**: Updated `RULES.md`, `ARCHITECTURE.md`, and `DATA_MODELS.md` to reflect the current state of the React/Vite project.
- **Architectural Decisions**: Documented the use of React 19, Vite, Tailwind CSS v4, and standard directory structure. Captured core data models from `src/types.ts`.
- **Known Issues/Next Steps**: The system is fully initialized and ready for feature development.
