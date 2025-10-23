# Setup Guide for Marco & Sara E-Learning Platform

## Quick Start

Follow these steps to get the project running on your local machine:

### 1. Install Dependencies

First, make sure you have Node.js 18+ installed. Then run:

```bash
npm install
```

This will install all required packages:
- Next.js 14 (React framework)
- TypeScript (Type safety)
- Tailwind CSS (Styling)
- Framer Motion (Animations)
- Lucide React (Icons)

### 2. Run Development Server

Start the development server:

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

### 3. Build for Production

When ready to deploy:

```bash
npm run build
npm start
```

## Project Structure Overview

```
marcoysara/
├── app/                    # Next.js 14 App Router
│   ├── catalog/           # Class catalog page
│   ├── signin/            # Sign in page
│   ├── join/              # Registration page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
│
├── components/            # Reusable React components
│   ├── Header.tsx         # Navigation with animations
│   ├── Hero.tsx           # Hero section
│   ├── FeaturedClasses.tsx
│   ├── Categories.tsx     # Class categories
│   ├── Testimonials.tsx   # Customer reviews
│   ├── Pricing.tsx        # Pricing plans
│   └── Footer.tsx         # Footer
│
├── public/                # Static assets
│   └── grid.svg          # Background pattern
│
└── Configuration files
    ├── package.json       # Dependencies
    ├── tsconfig.json      # TypeScript config
    ├── tailwind.config.ts # Tailwind config
    ├── next.config.js     # Next.js config
    └── postcss.config.js  # PostCSS config
```

## Key Features Implemented

### ✅ Pages
- **Home** (`/`) - Landing page with all sections
- **Catalog** (`/catalog`) - Browse all classes with filters
- **Sign In** (`/signin`) - User authentication
- **Join** (`/join`) - User registration

### ✅ Components
- **Header** - Sticky navigation with scroll effects
- **Hero** - Animated hero section with gradient orbs
- **Featured Classes** - Showcase popular classes
- **Categories** - 5 dance categories with hover effects
- **Testimonials** - Auto-rotating carousel
- **Pricing** - 3 subscription tiers
- **Footer** - Links and social media

### ✅ Design Features
- 🎨 Modern gradient design with vibrant colors
- 🎬 Smooth animations throughout
- 📱 Fully responsive (mobile, tablet, desktop)
- ⚡ Optimized performance
- 🌙 Dark theme with neon accents
- ✨ Hover effects and transitions

## Design System

### Colors
- **Primary**: Pink (#ec4899) to Rose (#dc2626)
- **Secondary**: Purple (#a855f7) to Pink (#ec4899)
- **Accent**: Indigo (#6366f1) to Purple (#8b5cf6)
- **Background**: Black (#000000)
- **Text**: White with opacity variants

### Typography
- **Font**: Inter (Google Fonts)
- **Headings**: Bold, large scale
- **Body**: Regular, readable size

### Animations
- `fade-in` - Fade in effect
- `slide-up` - Slide up from bottom
- `slide-down` - Slide down from top
- `scale-in` - Scale from 95% to 100%
- `float` - Floating effect for decorative elements

## Next Steps

### Recommended Enhancements

1. **Backend Integration**
   - Set up authentication (NextAuth.js)
   - Connect to database (Prisma + PostgreSQL)
   - Implement video streaming

2. **Payment Integration**
   - Stripe for subscriptions
   - Payment processing
   - Subscription management

3. **User Dashboard**
   - Progress tracking
   - Saved classes
   - Personalized recommendations

4. **Video Player**
   - Custom video player
   - Playback controls
   - Quality settings
   - Captions

5. **Additional Pages**
   - About page
   - Individual class pages
   - Instructor profiles
   - Blog section

## Environment Variables

Create a `.env.local` file for any environment variables:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=your_api_url
```

## Deployment Options

### Vercel (Recommended)
1. Push to GitHub
2. Import to Vercel
3. Deploy automatically

### Other Options
- Netlify
- AWS Amplify
- Digital Ocean
- Custom server

## Troubleshooting

### Common Issues

**Issue**: Module not found errors
**Solution**: Run `npm install` again

**Issue**: Port 3000 already in use
**Solution**: Kill the process or use a different port:
```bash
npm run dev -- -p 3001
```

**Issue**: Styles not loading
**Solution**: Clear `.next` folder:
```bash
rm -rf .next
npm run dev
```

## Support

For questions or issues:
- Check the README.md
- Review Next.js documentation
- Check Tailwind CSS documentation

## Credits

Built with:
- **Next.js** - React framework
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide Icons** - Icon library

---

**Happy Coding! 💃🕺**


