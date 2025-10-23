# 🎨 Font Guide - Marco & Sara Platform

## ✅ **Current Font: Poppins**

Your website now uses **Poppins** - a beautiful, modern geometric sans-serif perfect for creative and dance brands!

### **Why Poppins?**

✨ **Modern & Professional** - Clean geometric design  
💃 **Perfect for Dance** - Friendly yet elegant  
📱 **Excellent Readability** - Works on all screens  
🎨 **Multiple Weights** - From light (300) to black (900)  
🌍 **International Support** - Latin characters  
⚡ **Web Optimized** - Fast loading with Google Fonts  

---

## 🎯 **Font Weights Being Used:**

| Weight | Name | Usage |
|--------|------|-------|
| 300 | Light | Body text, descriptions |
| 400 | Regular | Standard text |
| 500 | Medium | Emphasis |
| 600 | Semi-Bold | Subheadings |
| 700 | Bold | Headings, buttons |
| 800 | Extra-Bold | Large headings |
| 900 | Black | Hero text, impact |

---

## 🎨 **Typography System:**

### **Headings:**
```css
Hero Titles:      font-black (900) + tracking-tight
Section Titles:   font-bold (700) + leading-tight
Card Titles:      font-black (900) + text-3xl/4xl
Subheadings:      font-semibold (600)
```

### **Body Text:**
```css
Primary:          font-normal (400)
Descriptions:     font-light (300) + leading-relaxed
Emphasis:         font-semibold (600)
Labels:           font-semibold (600) + uppercase + tracking-wider
```

### **Buttons & CTAs:**
```css
Buttons:          font-bold (700)
Links:            font-medium (500)
Navigation:       font-medium (500)
```

---

## 🔤 **Alternative Font Suggestions:**

If you want to try other premium fonts, here are excellent alternatives:

### **1. Outfit** ⭐ (Highly Recommended)
- **Style:** Modern geometric sans-serif
- **Vibe:** Clean, professional, trendy
- **Perfect for:** Tech-forward dance platforms
- **Weights:** 100-900
```typescript
import { Outfit } from "next/font/google";
const outfit = Outfit({ 
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700', '800', '900']
});
```

### **2. Plus Jakarta Sans** ⭐ (Premium Feel)
- **Style:** Humanist sans-serif
- **Vibe:** Elegant, sophisticated, modern
- **Perfect for:** Luxury dance brands
- **Weights:** 200-800
```typescript
import { Plus_Jakarta_Sans } from "next/font/google";
const plusJakarta = Plus_Jakarta_Sans({ 
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700', '800']
});
```

### **3. Sora** ⭐ (Unique & Modern)
- **Style:** Contemporary sans-serif
- **Vibe:** Artistic, creative, unique
- **Perfect for:** Standout dance brands
- **Weights:** 100-800
```typescript
import { Sora } from "next/font/google";
const sora = Sora({ 
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700', '800']
});
```

### **4. Montserrat** (Classic Modern)
- **Style:** Geometric sans-serif
- **Vibe:** Professional, reliable, clean
- **Perfect for:** Traditional yet modern
- **Weights:** 100-900
```typescript
import { Montserrat } from "next/font/google";
const montserrat = Montserrat({ 
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700', '800', '900']
});
```

### **5. Space Grotesk** (Edgy & Bold)
- **Style:** Geometric grotesque
- **Vibe:** Bold, edgy, contemporary
- **Perfect for:** Urban dance styles
- **Weights:** 300-700
```typescript
import { Space_Grotesk } from "next/font/google";
const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700']
});
```

---

## 🎨 **Font Pairing Ideas:**

### **Option 1: Headings + Body**
```
Headings: Poppins (Bold, Black)
Body: Poppins (Light, Regular)
✅ Currently implemented - Consistent & clean
```

### **Option 2: Display + Text (Premium)**
```
Display: Outfit (Bold, Black) - For big headings
Text: Poppins (Regular, Light) - For body
✨ Creates visual hierarchy
```

### **Option 3: Bold + Elegant**
```
Headings: Space Grotesk (Bold)
Body: Plus Jakarta Sans (Regular)
🎯 Modern with premium feel
```

---

## 📊 **Typography Hierarchy:**

```
Hero Titles:        text-6xl to text-8xl (60-96px)
Section Headings:   text-5xl to text-7xl (48-72px)
Card Titles:        text-3xl to text-4xl (30-36px)
Subheadings:        text-xl to text-2xl (20-24px)
Body Text:          text-base to text-lg (16-18px)
Small Text:         text-sm (14px)
Captions:           text-xs (12px)
```

---

## 🎯 **Font Best Practices:**

### **Do's ✅**
- Use `font-black` (900) for hero text
- Use `tracking-tight` on large headings
- Use `leading-relaxed` on body text
- Use `font-light` (300) for descriptions
- Maintain consistent weight hierarchy

### **Don'ts ❌**
- Don't use too many weights in one design
- Don't use `font-black` on small text
- Don't forget `leading-tight` on big text
- Don't mix too many font families
- Don't use light weights on dark backgrounds

---

## 🔧 **How to Change Font:**

1. **Open:** `app/layout.tsx`
2. **Replace the import:**
```typescript
import { YourFont } from "next/font/google";
```
3. **Update the const:**
```typescript
const yourFont = YourFont({ 
  subsets: ["latin"],
  weight: ['300', '400', '600', '700', '900']
});
```
4. **Update the className:**
```typescript
<body className={yourFont.className}>
```

---

## 🎨 **Current Text Styling System:**

### **Featured Card (Hero):**
- Badge: `text-xs uppercase tracking-wider font-semibold`
- Title: `text-6xl font-black tracking-tight`
- Description: `text-2xl font-semibold`
- Detail: `text-base font-light leading-relaxed`
- CTA: `text-base font-bold`

### **Medium Cards:**
- Icon: `w-14 h-14 with drop-shadow`
- Title: `text-4xl font-black tracking-tight`
- Description: `text-lg font-semibold`
- Detail: `text-sm font-light leading-relaxed`
- CTA: `text-base font-bold`

### **Small Cards:**
- Title: `text-3xl font-black tracking-tight`
- Description: `text-base font-semibold`
- Detail: `text-sm font-light`
- CTA: `text-base font-bold`

---

## 💡 **Typography Tips:**

### **For Headers:**
```css
font-weight: 900 (Black)
letter-spacing: -0.025em (tracking-tight)
line-height: 1.1 (leading-tight)
```

### **For Body:**
```css
font-weight: 300-400 (Light/Regular)
line-height: 1.625 (leading-relaxed)
opacity: 0.8 for secondary text
```

### **For CTAs:**
```css
font-weight: 700 (Bold)
text-transform: uppercase (for small labels)
letter-spacing: 0.05em (tracking-wider for labels)
```

---

## 🌟 **Font Loading Optimization:**

```typescript
const poppins = Poppins({ 
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  subsets: ["latin"],
  display: 'swap',  // ✅ Prevents invisible text
});
```

**Benefits:**
- ✅ Only loads weights you use
- ✅ `display: swap` shows fallback immediately
- ✅ Automatic font optimization by Next.js
- ✅ No FOUT (Flash of Unstyled Text)

---

## 📏 **Font Scale Reference:**

```
9xl  → 128px  → Mega hero (rarely used)
8xl  → 96px   → Hero titles
7xl  → 72px   → Section titles
6xl  → 60px   → Large headings
5xl  → 48px   → Headings
4xl  → 36px   → Card titles
3xl  → 30px   → Subheadings
2xl  → 24px   → Large body
xl   → 20px   → Emphasized text
lg   → 18px   → Large body
base → 16px   → Default body
sm   → 14px   → Small text
xs   → 12px   → Captions
```

---

## 🎨 **Color + Font Combinations:**

### **On Dark Backgrounds:**
```css
Headings:     text-white + font-black (900)
Body:         text-white/80 + font-light (300)
Emphasis:     text-amber-100 + font-semibold (600)
Descriptions: text-white/70 + font-light (300)
```

### **On Light Backgrounds:**
```css
Headings:     text-black + font-black (900)
Body:         text-gray-700 + font-normal (400)
Emphasis:     text-amber-600 + font-semibold (600)
Descriptions: text-gray-600 + font-light (300)
```

---

## ✅ **What's Implemented:**

✅ **Poppins font** across entire website  
✅ **7 weight variations** (300-900)  
✅ **Modern text styling** in category cards  
✅ **Proper font hierarchy** throughout  
✅ **Optimized loading** with `display: swap`  
✅ **Consistent weight usage** in components  

---

## 🚀 **Font Performance:**

- **File Size:** ~8-10KB per weight
- **Total Weights:** 7 (300, 400, 500, 600, 700, 800, 900)
- **Total Size:** ~60KB (compressed)
- **Load Time:** <100ms (with Google CDN)
- **Caching:** Automatic browser caching

---

## 💎 **Pro Tips:**

1. **Use `font-black` sparingly** - Only for hero/impact text
2. **Tight tracking on large text** - Makes it more elegant
3. **Light weights for descriptions** - Easier to read
4. **Bold for CTAs** - Demands attention
5. **Consistent spacing** - Use Tailwind's built-in line heights

---

**Your platform now has professional, modern typography that matches premium dance academies worldwide!** ✨

*Font: Poppins by Indian Type Foundry*

