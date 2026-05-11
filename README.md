# Military Recruitment Portal

[![CI](https://github.com/yourusername/military-recruitment-portal/actions/workflows/ci.yml/badge.svg)](https://github.com/yourusername/military-recruitment-portal/actions/workflows/ci.yml)
[![Deploy](https://github.com/yourusername/military-recruitment-portal/actions/workflows/deploy.yml/badge.svg)](https://github.com/yourusername/military-recruitment-portal/actions/workflows/deploy.yml)
[![codecov](https://codecov.io/gh/yourusername/military-recruitment-portal/branch/main/graph/badge.svg)](https://codecov.io/gh/yourusername/military-recruitment-portal)

A professional military-themed recruitment website frontend inspired by joinpakarmy.gov.pk, built with Next.js, TypeScript, Tailwind CSS, and Microsoft Fluent UI.

## Features

- **Top Bar**: Announcement strip with important notices
- **Navigation**: Sticky navbar with logo and menu items (Home, Apply Online, Registration Slip, Eligibility, Contact)
- **Hero Section**: Full-width banner with background image and call-to-action
- **Quick Actions**: Four equal-width action boxes (Apply Online, Registration Slip, Results, Contact)
- **Announcement Section**: Highlighted important notices
- **Content Sections**:
  - Recruitment Categories (Commissioned Officer, Soldier, Medical Corps, Engineering Corps)
  - Eligibility Criteria with bullet points
  - How to Apply step-by-step guide
- **Footer**: Dark-themed footer with multiple columns and social media links

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript 5 (Strict Mode)
- **Styling**: Tailwind CSS 3 + Microsoft Fluent UI v9
- **State**: TanStack Query + Zustand
- **Testing**: Jest + React Testing Library
- **Icons**: Fluent UI Icons + Custom SVG
- **CI/CD**: GitHub Actions
- **Quality**: ESLint + Prettier + Husky

## Design System

### Colors
- Primary: Military Green (#1f3d2b)
- Secondary: Olive (#556b2f)
- Accent: Light Beige (#f5f5dc)
- Text: White and Gray variations

### Typography
- Font: Inter (Google Fonts)
- Clean, modern sans-serif

### Responsive Design
- Mobile-first approach
- Responsive grid layouts
- Mobile hamburger menu
- Optimized for all screen sizes

## Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
frontend/
├── .github/
│   └── workflows/       # CI/CD pipelines
│       ├── ci.yml       # Continuous Integration
│       ├── deploy.yml   # Production deployment
│       └── pr-preview.yml # PR preview builds
├── src/
│   ├── app/            # Next.js App Router
│   │   ├── globals.css
│   │   ├── layout.tsx  # Root layout with providers
│   │   └── page.tsx    # Main page
│   ├── components/
│   │   ├── layout/     # Layout components (Footer, Navbar, SkipLink)
│   │   └── ui/         # UI components (FluentButton, LazyImage, ThemeToggle, Icons)
│   ├── features/       # Feature-based modules
│   │   ├── contact/    # Contact feature (components, hooks, types)
│   │   ├── content/    # Content feature (LifeOfValour, QuickActions, QuoteSection)
│   │   ├── faq/        # FAQ feature
│   │   ├── gallery/    # Image gallery feature
│   │   ├── hero/       # Hero section feature
│   │   ├── medical/    # Medical standards feature
│   │   ├── navigation/ # Navigation features (TopBar, announcements)
│   │   └── recruitment/# Recruitment feature
│   ├── lib/
│   │   ├── a11y/       # Accessibility utilities and hooks
│   │   ├── api/        # API client (Axios) with types
│   │   ├── fluent/     # Fluent UI theme configuration
│   │   ├── hooks/      # Custom TanStack Query hooks
│   │   ├── performance/# Performance monitoring utilities
│   │   ├── query/      # TanStack Query provider and keys
│   │   └── store/      # Zustand global state
│   ├── test-utils/     # Testing utilities and mocks
│   └── types/          # Global TypeScript types
├── jest.config.ts      # Jest configuration
├── lighthouserc.js     # Lighthouse CI configuration
└── package.json
```

## Components

### TopBar
- Thin announcement strip
- Dark green background
- Animated pulse icon
- Responsive text

### Navbar
- Sticky positioning
- Logo on left
- Menu items on right
- Mobile hamburger menu
- Smooth scroll to sections

### Hero
- Full viewport height
- Background image with overlay
- Centered content with fade-in animations
- Statistics display
- Scroll indicator

### QuickActions
- 4 equal-width boxes
- Hover effects (scale + shadow)
- Icon + title + description
- Responsive grid layout

### Sections
- Recruitment Categories: 4-column grid
- Eligibility: Two-column layout with image
- How to Apply: Step-by-step timeline

### Footer
- Dark military green theme
- 4 columns: Quick Links, Join Info, Contact, Social
- Social media icons
- Copyright bar

## Animations

- Fade-in animations on scroll
- Smooth hover transitions
- Scale effects on interactive elements
- Pulse animation for notifications

## Accessibility

- Semantic HTML5 elements
- Proper heading hierarchy
- Alt text for images
- Focus states on interactive elements
- Keyboard navigation support

## Performance

- Optimized images
- Minimal CSS with Tailwind
- Component-based architecture
- Efficient rendering with React

## CI/CD Pipeline

### Continuous Integration
- **Code Quality**: TypeScript type-checking, ESLint, Prettier
- **Testing**: Automated Jest test runs with coverage reporting
- **Security**: npm audit for vulnerability scanning
- **Build**: Next.js production build verification

### Continuous Deployment
- **Staging**: Automatic preview deployments for PRs
- **Production**: Automated deployment on main branch merges
- **Performance**: Lighthouse CI audits on every deployment

### Automated Dependency Updates
- Dependabot configured for weekly npm updates
- Automatic security patch applications
- Reviewer assignment for dependency PRs

## Deployment Platforms

Pre-configured for deployment to:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **Azure Static Web Apps**
- **AWS Amplify**
- **GitHub Pages**

To configure deployment, uncomment and set the appropriate secrets in your repository settings.

## Customization

The project is designed to be easily customizable:
- Update colors in `tailwind.config.js`
- Modify content in component files
- Add new sections to `Sections.tsx`
- Customize styling with Tailwind classes

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## License

This project is for demonstration purposes only.
