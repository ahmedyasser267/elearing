# إتقان | Itqan — Premium Bilingual E-Learning Platform

A modern, premium bilingual (Arabic/English) e-learning platform built with vanilla HTML5, CSS3, and JavaScript.

## Project Structure

```
itqan/
├── index.html                  # Main SPA entry point (all 4 pages)
├── css/
│   ├── main.css                # CSS entry point (imports all stylesheets)
│   ├── variables.css           # Design tokens & CSS custom properties
│   ├── reset.css               # CSS reset & base element styles
│   ├── base.css                # Utility classes, patterns, layout
│   ├── animations.css          # Keyframes & scroll reveal classes
│   ├── components/
│   │   ├── navbar.css          # Navigation bar (desktop + mobile)
│   │   ├── buttons.css         # Button variants & sizes
│   │   ├── cards.css           # Course & instructor cards
│   │   ├── forms.css           # Form inputs, selects, checkboxes, auth UI
│   │   └── footer.css          # Footer layout & social links
│   ├── sections/
│   │   ├── hero.css            # Hero section with floating cards
│   │   ├── categories.css      # Category pills scroll
│   │   ├── courses.css         # Courses & instructors grid layouts
│   │   ├── how-it-works.css    # 3-step process section
│   │   ├── testimonials.css    # Testimonial slider & dots
│   │   ├── pricing.css         # Pricing cards & toggle
│   │   └── cta.css             # Call-to-action banner
│   ├── pages/
│   │   ├── auth.css            # Login & register side panels
│   │   └── dashboard.css       # Dashboard layout, sidebar, stats
│   └── responsive.css          # All responsive breakpoints
├── js/
│   ├── app.js                  # Main initialization (DOMContentLoaded)
│   ├── data.js                 # Static data (courses, instructors, testimonials)
│   ├── core/
│   │   ├── state.js            # Global application state
│   │   ├── router.js           # SPA page navigation (show/hide)
│   │   └── language.js         # AR/EN language toggle + RTL/LTR
│   ├── components/
│   │   ├── navbar.js           # Navbar scroll effect & mobile menu
│   │   ├── renderer.js         # Dynamic content renderers (courses, etc.)
│   │   ├── slider.js           # Testimonial auto-slider
│   │   └── counters.js         # Animated number counters
│   ├── pages/
│   │   ├── auth.js             # Login, register, password toggle
│   │   └── dashboard.js        # Dashboard sidebar & animations
│   └── utils/
│       ├── helpers.js           # Star ratings, number formatting
│       ├── validation.js        # Form validation (real-time)
│       └── animations.js        # IntersectionObserver scroll reveals
├── assets/
│   ├── images/                 # Image assets (placeholder)
│   └── icons/                  # Icon assets (placeholder)
├── package.json                # Dev server configuration
├── .gitignore                  # Git ignore rules
└── README.md                   # This file
```

## Quick Start

### Option 1: Open directly
Simply open `index.html` in your browser. Works with `file://` protocol.

### Option 2: Local dev server (recommended)
```bash
npm install
npm start
```
Then open `http://localhost:3000` in your browser.

## Demo Credentials
- **Email:** `student@itqan.com`
- **Password:** `Test1234`

## Pages
1. **Landing Page** — Hero, categories, courses, instructors, testimonials, pricing, CTA, footer
2. **Register** — Split-screen registration with validation
3. **Login** — Split-screen login with dummy auth
4. **Dashboard** — Sidebar navigation, stats, progress, certificates

## Features
- Full RTL (Arabic) / LTR (English) toggle
- Responsive design (320px → 1440px)
- Scroll-triggered animations (IntersectionObserver)
- Animated number counters
- Auto-advancing testimonial slider
- Real-time form validation
- No frameworks — pure HTML/CSS/JS
- Google Fonts (Cairo, Sora, Inter) + Font Awesome 6

## Design System
| Token | Value | Usage |
|-------|-------|-------|
| Primary | `#0A1628` | Deep navy backgrounds |
| Accent | `#C9973A` | Gold CTAs & highlights |
| Secondary | `#1E3A5F` | Midnight blue accents |
| Surface | `#F7F9FC` | Off-white backgrounds |
| Success | `#2ECC71` | Success states |
| Error | `#E74C3C` | Error states |

## License
Proprietary — All rights reserved © 2026 Itqan
