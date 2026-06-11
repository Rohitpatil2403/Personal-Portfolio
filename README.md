# Rohit Patil Portfolio

A modern single-page portfolio built with React, Vite, Tailwind CSS, and Framer Motion. The site presents personal details, skills, projects, work journey, and contact information in a polished animated layout.

## Features

- Animated hero section with typing text, floating elements, and particle background
- Responsive navigation with a mobile menu
- About section with stats and timeline highlights
- Skills section with interactive category switching
- Projects grid with animated cards and a modal for project details
- Experience timeline with responsive mobile and desktop layouts
- Contact section with social links and a styled message form
- Scroll progress indicator and cursor glow effects

## Tech Stack

- React 19
- Vite
- Tailwind CSS 4
- Framer Motion
- Lucide React icons
- react-intersection-observer

## Project Structure

- `src/App.jsx` - App shell and section composition
- `src/components/` - Shared UI components and effects
- `src/sections/` - Main page sections
- `src/data/` - Portfolio content and structured data
- `src/hooks/` - Reusable React hooks

## Getting Started

### Prerequisites

- Node.js 18+ recommended

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

### Lint the project

```bash
npm run lint
```

## Content Customization

- Update personal details in `src/data/personal.js`
- Update project cards in `src/data/projects.js`
- Update skills data in `src/data/skills.js`
- Adjust global styling in `src/index.css`

## Notes

- The portfolio is designed to be responsive across mobile, laptop, and desktop screens.
- Animations are powered by Framer Motion and can be tuned section by section if needed.
