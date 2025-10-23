# Marco & Sara - E-Learning Platform

A modern, animated e-learning platform for bachata dancing built with Next.js 14, TypeScript, and Tailwind CSS.

## ✨ Features

- 🎨 **Beautiful Modern Design** - Vibrant colors with smooth gradients
- 🎬 **Smooth Animations** - Engaging animations using Framer Motion
- 📱 **Fully Responsive** - Works perfectly on all devices
- ⚡ **Fast Performance** - Built with Next.js 14 App Router
- 🎯 **Interactive UI** - Hover effects and dynamic components
- 🔐 **Authentication Ready** - Sign in and join pages structure
- 💳 **Pricing Plans** - Multiple subscription options
- 📚 **Class Categories** - Organized by dance style and level

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
marcoysara/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── Hero.tsx            # Hero section with animations
│   ├── FeaturedClasses.tsx # Featured classes carousel
│   ├── Categories.tsx      # Class categories grid
│   ├── Testimonials.tsx    # Customer testimonials
│   ├── Pricing.tsx         # Pricing plans
│   └── Footer.tsx          # Footer with links
├── public/
│   └── grid.svg            # Background pattern
├── tailwind.config.ts      # Tailwind configuration
└── package.json            # Dependencies
```

## 🎨 Key Components

### Header
- Animated navigation with scroll effect
- Dropdown menu for class categories
- Mobile-responsive menu
- Gradient logo and CTA buttons

### Hero Section
- Animated text reveals
- Floating gradient orbs
- Statistics showcase
- Call-to-action buttons

### Featured Classes
- Class cards with play buttons
- Duration, rating, and level indicators
- Hover animations
- Video thumbnails

### Categories
- 5 main dance categories
- Interactive hover effects
- Gradient backgrounds
- Icon animations

### Pricing
- 3 subscription tiers
- Feature comparison
- Popular plan highlight
- Animated cards

### Testimonials
- Auto-rotating carousel
- 5-star ratings
- Social proof statistics
- Smooth transitions

## 🛠️ Built With

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animations
- **Lucide React** - Icons

## 🎨 Color Palette

- **Primary Pink**: #ec4899 → #dc2626
- **Purple Accent**: #a855f7 → #c026d3
- **Indigo**: #6366f1 → #8b5cf6
- **Background**: Pure black (#000000)
- **Text**: White with opacity variants

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🚀 Deployment

Build for production:

```bash
npm run build
npm start
```

## 📝 Environment Variables

Create a `.env.local` file for environment variables:

```env
NEXT_PUBLIC_API_URL=your_api_url
NEXT_PUBLIC_SITE_URL=your_site_url
```

## 🎯 Future Enhancements

- [ ] Video player integration
- [ ] User authentication system
- [ ] Payment gateway integration
- [ ] Progress tracking dashboard
- [ ] Live class scheduling
- [ ] Community forum
- [ ] Mobile app

## 📄 License

© 2024 Marco & Sara. All rights reserved.

## 🤝 Contributing

This is a proprietary project for Marco & Sara.

---

**Built with ❤️ using Next.js**


