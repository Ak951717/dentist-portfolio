# Lumina Dental Clinic - Premium Portfolio Website

A production-ready, high-end dentist portfolio website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion. This project is designed to convey professionalism, clinical excellence, and build patient trust while maximizing appointment conversions.

## 🚀 Features

- **Next.js 15 (App Router)** - Leveraging Server Components for optimal performance and SEO.
- **Premium Design System** - Curated clinical color palette with CSS variables for easy theming.
- **Fully Responsive** - Flawless experience across mobile, tablet, and desktop.
- **Micro-Animations** - Subtle, professional Framer Motion effects.
- **SEO Optimized** - Structured data (JSON-LD), sitemap, robots.txt, and optimized metadata.
- **Performance Focused** - Optimized images and minimal client-side hydration.
- **Accessible (WCAG AA)** - Semantic HTML and keyboard-navigable components.
- **shadcn/ui** - Industry-standard component library for consistent and accessible UI.

## 🛠️ Tech Stack

- **Framework:** [Next.js](https://nextjs.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Components:** [shadcn/ui](https://ui.shadcn.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Fonts:** [Next/Font](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) (Inter & Outfit)

## 📁 Project Structure

```text
src/
├── app/               # App Router pages and layouts
├── components/        # UI components
│   ├── layout/        # Navbar, Footer
│   ├── sections/      # Home page sections (Hero, Highlights, etc.)
│   ├── shared/        # Reusable components (Section, Container, SEO)
│   └── ui/            # shadcn/ui primitive components
├── lib/               # Utility functions
└── ...
```

## 🏁 Getting Started

### Prerequisites

- Node.js 18.17.0 or later
- npm (or yarn/pnpm)

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd dentist-portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## 🌐 SEO & Technical Details

- **Structured Data:** The clinic uses `Dentist` schema via JSON-LD for local business SEO.
- **Sitemap:** Automatically generated at `/sitemap.xml`.
- **Performance:** Images are served via `next/image` with proper sizing and priority loading for the LCP element.

## 👨‍⚕️ Developer Notes

- The theming is controlled via `src/app/globals.css` using HSL CSS variables.
- Animations are kept "subtle & elegant" per the project guidelines to maintain a clinical atmosphere.
- No third-party tracking is included by default.

## 📄 License

This project is open-source and available under the MIT License.
