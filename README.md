# Luma AI Careers Page (2025 Redesign)

This repository contains the source code for the new **Luma AI Careers** portal. 

The site is designed to be a high-performance, visually immersive gateway for prospective talent, reflecting our identity as a full-stack intelligence company. It features editorial typography, fluid motion (Framer Motion), and real-time integration with our ATS.

## ⚡️ Tech Stack

- **Framework:** React 19
- **Styling:** Tailwind CSS (Utility-first, heavily customized config)
- **Animation:** Framer Motion (Complex gestures, marquees, enter animations)
- **Icons:** Lucide React
- **Data Source:** Gem ATS API (Public Job Board)

## 📂 Project Structure

```bash
├── components/
│   ├── Navbar.tsx       # Responsive nav with backdrop blur & scroll states
│   ├── Hero.tsx         # Infinite drag-enabled marquee carousel
│   ├── Mission.tsx      # Company mission statement & video slideshow
│   ├── Benefits.tsx     # Grid layout for perks/benefits
│   ├── JobBoard.tsx     # Main logic: Fetches from Gem, handles filtering/search
│   ├── JobRow.tsx       # Individual job list item component
│   └── Footer.tsx       # Social links and legal footer
├── constants.ts         # Static data (Fallbacks, Benefit copy, Image/Video URLs)
├── types.ts             # TypeScript interfaces for Jobs, Benefits, etc.
└── App.tsx              # Main entry point
```

## 🔌 Gem ATS Integration

The Job Board (`components/JobBoard.tsx`) fetches live roles directly from the Gem Public API.

- **Endpoint:** `https://api.gem.com/job_board/v0/{slug}/job_posts/`
- **Slugs:** We query multiple slugs (`lumalabs-ai`, `lumalabs`, etc.) to ensure full coverage of our open roles.
- **Logic:**
  - Roles are deduped and mapped to high-level **Departments** (e.g., "Foundation Models" → "Research").
  - The `Talent Community` and `General Application` roles are filtered out of the main list and displayed in a dedicated section at the bottom.
  - **Security:** HTML tags are stripped from API responses to prevent XSS.

## 🎨 Design System & Assets

### Typography
We use **Inter** for a clean, technical, and editorial aesthetic.
- **Headings:** Tight tracking (`tracking-tighter`), generally Semibold.
- **Micro-copy:** Uppercase, wide tracking (`tracking-widest`), Bold.

### Assets
- **Images/Videos:** Hosted on Google Cloud Storage (`luma-careers-assets`).
- **Videos:** The `Mission` component streams raw MP4s. Ensure any new video assets are optimized for web playback to maintain performance.

## 🚀 Development

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Commands
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## 📝 Contribution Guidelines

1.  **Aesthetics First:** This page represents our brand. Animations should be smooth (`spring` physics), and spacing should be pixel-perfect.
2.  **Mobile Responsiveness:** All components must degrade gracefully to mobile. The Job Board has a dedicated mobile filter modal.
3.  **Copy Updates:** 
    - Job descriptions come from **Gem**.
    - Static site copy (Mission, Benefits) is located in `constants.ts`.

---
*Internal Use Only - Luma AI Engineering*
