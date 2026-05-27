# CRED Clone — Frontend Task

A pixel-perfect, fully responsive React.js clone of the CRED website with premium animations and NeoPOP UI design system.

## 🚀 Tech Stack

- **React.js** (with Vite)
- **Tailwind CSS** — Utility-first styling
- **Framer Motion** — Smooth animations
- **React Icons** — Icon library
- **Swiper.js** — Carousel/slider

## ✨ Features

- ✅ **Hero Section** — Fullscreen dark theme, floating animations, gradient typography
- ✅ **About/Trust Section** — Scroll reveal animations, members-only concept
- ✅ **Features Section** — 6 feature cards (Bills, Rewards, Credit Score, UPI, CRED Coins, Cashback)
- ✅ **NeoPOP UI** — Glassmorphism, 3D buttons, bold shadows, tilt hover effects
- ✅ **Testimonials** — App Store/Play Store ratings, animated number counters
- ✅ **Security Section** — 6 security feature cards, certification badges
- ✅ **Footer** — Full links, social icons, CTA banner
- ✅ **Loading Screen** — CRED logo animation
- ✅ **Custom Cursor** — Gold cursor with follower effect
- ✅ **Sticky Navbar** — Transparent → solid on scroll, mobile hamburger menu
- ✅ **Fully Responsive** — Mobile, tablet, and desktop

## 🛠️ Setup & Run

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## 📦 Deploy to Vercel

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repo
4. Click Deploy — Done! ✅

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx        # Sticky navbar with mobile menu
│   ├── Hero.jsx          # Fullscreen hero with animations
│   ├── About.jsx         # Trust section with scroll reveal
│   ├── Features.jsx      # Feature cards grid
│   ├── NeoPOP.jsx        # NeoPOP design system showcase
│   ├── Testimonials.jsx  # Reviews + animated counters
│   ├── Security.jsx      # Security features grid
│   ├── Footer.jsx        # Full footer with links
│   └── Loader.jsx        # Loading screen
├── App.jsx               # Main app with cursor effect
└── index.css             # Global styles + Tailwind
```

## 🎨 Design Decisions

- **Color Palette**: Deep black `#080808` + Gold `#c8a96e` — CRED's signature premium look
- **Typography**: Bebas Neue (headings) + Syne (subheadings) + DM Sans (body)
- **NeoPOP**: Hard offset shadows, 3D buttons, glassmorphism cards
- **Animations**: Scroll-triggered fade-ins, floating orbs, animated counters, tilt cards
