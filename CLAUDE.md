# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Velvet Bean is a React single-page application for an artisan coffee shop website. It uses a modern stack with React 19, Vite, Tailwind CSS v4, and Framer Motion for animations.

## Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## Architecture

The app is a single-page layout with scroll-based section navigation. Components are organized in `src/components/` as modular sections:

- **Navbar**: Fixed navigation with scroll state and mobile hamburger menu
- **Hero**: Landing section with hero image/background
- **Menu**: Coffee/drink menu display
- **About**: Coffee shop story section
- **Testimonials**: Customer reviews carousel
- **Gallery**: Image gallery grid
- **Reservation**: Table booking form
- **Contact**: Contact information and form
- **Footer**: Site footer with links

## Styling

Uses Tailwind CSS v4 with the `@tailwindcss/vite` plugin. Custom theme colors are defined in `src/index.css`:

- `--color-primary`: #1a1a1a
- `--color-accent`: #d97706 (amber-600)
- `--color-background`: #fafaf9
- `--color-surface`: #ffffff

## Dependencies

- **react/react-dom**: ^19.2.5
- **framer-motion**: ^12.38.0 (animations)
- **lucide-react**: ^1.11.0 (icons)
- **tailwindcss**: ^4.2.4
- **vite**: ^8.0.10