# 🚀 Getting Started with Marco & Sara Platform

Welcome! This guide will help you get the Marco & Sara e-learning platform up and running.

## 📋 Prerequisites

Before you begin, ensure you have:
- **Node.js** version 18.0 or higher
- **npm** (comes with Node.js) or **yarn**
- A code editor (VS Code recommended)
- A modern web browser

## 🛠️ Installation Steps

### Step 1: Install Node.js Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

This command will:
- Install Next.js 14 and React 18
- Install TypeScript for type safety
- Install Tailwind CSS for styling
- Install Framer Motion for animations
- Install Lucide React for icons
- Set up all development tools

**Expected output**: You should see a progress bar and a success message after all packages are installed.

### Step 2: Start the Development Server

Run the development server:

```bash
npm run dev
```

**What happens**:
- Next.js compiles your application
- The server starts on port 3000
- Hot reload is enabled (changes reflect automatically)

You should see output similar to:
```
▲ Next.js 14.2.0
- Local:        http://localhost:3000
- Ready in 2.5s
```

### Step 3: Open in Browser

Open your browser and navigate to:
```
http://localhost:3000
```

You should see the beautiful Marco & Sara landing page! 🎉

## 🎨 What You'll See

### Home Page Features
- **Hero Section**: Animated "WHERE MOVEMENT MEETS MUSIC" with floating gradient orbs
- **Featured Classes**: Cards showcasing popular classes
- **Categories**: 5 interactive category cards with hover effects
- **Testimonials**: Auto-rotating customer reviews
- **Pricing**: 3 subscription tiers with detailed features
- **Footer**: Navigation links and social media

### Navigation
Click through the menu to explore:
- **Catalog** (`/catalog`) - Browse and filter all classes
- **Sign In** (`/signin`) - Authentication page
- **Join Now** (`/join`) - Registration page

## 🎯 Testing Features

### Test Animations
1. **Scroll down** - Watch elements animate in
2. **Hover over category cards** - See scale and glow effects
3. **Click dropdown menus** - Test navigation interactions
4. **Resize browser** - Check responsive design
5. **Open mobile menu** - Test hamburger menu

### Test Filters (Catalog Page)
1. Navigate to `/catalog`
2. Try the search bar
3. Filter by category
4. Filter by level
5. Reset filters

### Test Forms
1. Go to `/signin` or `/join`
2. Toggle password visibility
3. Fill in fields
4. Submit (console logs for now)

## 📱 Responsive Testing

Test on different screen sizes:

### Desktop (1024px+)
- Full navigation visible
- 3-column category grid
- Side-by-side layouts

### Tablet (768px - 1024px)
- 2-column grids
- Adapted layouts

### Mobile (< 768px)
- Hamburger menu
- Single column
- Stacked layouts

## 🎨 Customization Guide

### Change Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    500: '#your-color', // Change primary pink
  },
  accent: {
    500: '#your-color', // Change accent purple
  }
}
```

### Modify Animations

Edit `tailwind.config.ts` in the `animation` and `keyframes` sections.

### Update Content

- **Hero text**: Edit `components/Hero.tsx`
- **Categories**: Edit `components/Categories.tsx`
- **Pricing**: Edit `components/Pricing.tsx`
- **Classes**: Edit catalog data in `app/catalog/page.tsx`

## 🔧 Available Scripts

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint for code quality
npm run lint
```

## 🐛 Common Issues & Solutions

### Issue: "Module not found"
**Solution**: 
```bash
rm -rf node_modules
npm install
```

### Issue: Port 3000 is already in use
**Solution**: 
```bash
# Use a different port
npm run dev -- -p 3001
```

### Issue: Styles not applying
**Solution**:
```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

### Issue: TypeScript errors
**Solution**:
```bash
# Delete TypeScript cache
rm -rf .next
rm tsconfig.tsbuildinfo
npm run dev
```

## 📚 Learn More

### Resources
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

### Project Documentation
- **README.md** - Project overview and features
- **SETUP.md** - Detailed setup guide and architecture
- **This file** - Step-by-step getting started guide

## 🚀 Next Steps

Once you're comfortable with the basic setup:

1. **Customize the content** to match your specific needs
2. **Add your own images** to the public folder
3. **Integrate a backend** for authentication and data
4. **Set up payment processing** with Stripe
5. **Deploy to production** on Vercel or your preferred host

## ✅ Checklist

Before moving forward, ensure:
- [ ] Node.js 18+ is installed
- [ ] `npm install` completed successfully
- [ ] Development server runs without errors
- [ ] Home page loads correctly in browser
- [ ] Navigation works
- [ ] Animations are smooth
- [ ] Responsive design works on mobile

## 💡 Tips

1. **Use browser DevTools** - Press F12 to inspect elements and debug
2. **Check the console** - Look for any errors or warnings
3. **Save frequently** - Hot reload will update the page automatically
4. **Use VS Code extensions**:
   - ESLint
   - Tailwind CSS IntelliSense
   - Prettier

## 🆘 Getting Help

If you encounter issues:
1. Check the console for error messages
2. Review the documentation files
3. Check Next.js and Tailwind CSS documentation
4. Ensure all dependencies are installed correctly

---

## 🎉 You're Ready!

You now have a fully functional, modern e-learning platform running locally. Explore the code, customize it, and make it your own!

**Happy coding! 💃🕺**


