# PawFinder 🐾

A modern, fully responsive **Pet Adoption Website** built with React.js, Tailwind CSS, Bootstrap 5, and Framer Motion. PawFinder connects loving families with rescue animals through a premium, startup-quality UI.

![PawFinder](https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1200&q=80)

## Project Overview

PawFinder is a production-ready frontend application that simulates a real-world pet adoption platform. It features glassmorphism design, smooth animations, dark mode, wishlist functionality, and comprehensive adoption workflows.

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **React.js** (Vite) | UI framework & build tool |
| **Tailwind CSS v4** | Utility-first styling |
| **Bootstrap 5** | Grid system & form components |
| **Framer Motion** | Page & component animations |
| **React Router v7** | Client-side routing |
| **JavaScript (ES6+)** | Application logic |
| **localStorage** | Theme & favorites persistence |

## Features

### Pages
- **Home** – Hero section, featured pets, how-it-works, donation section
- **Pets** – Searchable & filterable pet grid with skeleton loaders
- **Pet Details** – Image gallery, personality traits, adoption fee
- **Adoption Form** – Validated application with success modal
- **About** – NGO story, mission, animated statistics
- **Success Stories** – Testimonial carousel with before/after images
- **Contact** – Contact form, Google Maps, social links

### UI/UX
- Glassmorphism + soft shadows
- Orange / cream / brown color palette
- Premium fonts (Fraunces + DM Sans)
- Dark / light mode toggle
- Scroll progress indicator
- Back to top button
- Lazy-loaded images with skeleton placeholders
- Favorites / wishlist (localStorage)
- SEO-friendly meta tags

## Installation

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher
- npm or yarn

### Setup Commands

```bash
# Clone or navigate to the project folder
cd "pet project"

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The dev server runs at **http://localhost:5173** by default.

## Folder Structure

```
pet project/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/          # Static assets
│   ├── components/
│   │   ├── about/       # About page components
│   │   ├── home/        # Home page sections
│   │   ├── layout/      # Navbar, Footer, loaders
│   │   ├── success/     # Testimonial carousel
│   │   └── ui/          # Reusable UI components
│   ├── data/            # Sample pet & content data
│   ├── hooks/           # Custom React hooks
│   ├── pages/           # Route pages
│   ├── styles/          # Global CSS & Tailwind
│   ├── utils/           # Validation & constants
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## Routes

| Path | Page |
|------|------|
| `/` | Home |
| `/pets` | Pet Listing |
| `/pets/:id` | Pet Details |
| `/adopt` | Adoption Form |
| `/adopt/:petId` | Adoption Form (pre-selected pet) |
| `/about` | About Us |
| `/success-stories` | Success Stories |
| `/contact` | Contact |

## Sample Data

The app includes 10 sample pets (dogs, cats, birds) with images from Unsplash, plus testimonials and donation campaigns. All data lives in `src/data/`.

## License

This project is created for educational and portfolio purposes.

---

Made with 🧡 for animals everywhere.
