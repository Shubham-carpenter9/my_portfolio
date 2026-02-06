# 🚀 Quick Start Guide

Get your portfolio up and running in 5 minutes!

## Step 1: Install Dependencies

```bash
cd portfolio
npm install
```

## Step 2: Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Step 3: Customize Your Content

### Update Personal Info (5 files to edit)

1. **app/layout.tsx** - Update meta title and description
2. **components/sections/Hero.tsx** - Change name, role, intro
3. **components/sections/About.tsx** - Update summary and skills
4. **components/sections/Projects.tsx** - Add your projects
5. **components/sections/Experience.tsx** - Update work history
6. **components/sections/Contact.tsx** - Change email and social links

### Quick Customization Checklist

- [ ] Update name in Hero section
- [ ] Change email in Contact section
- [ ] Update GitHub/LinkedIn links in Footer
- [ ] Add your projects to Projects section
- [ ] Update work experience
- [ ] Modify skills in About section
- [ ] Add your resume to `/public/resume.pdf`
- [ ] Update meta tags in layout.tsx

## Step 4: Build for Production

```bash
npm run build
npm start
```

## Step 5: Deploy to Vercel

1. Push to GitHub
2. Go to vercel.com
3. Import your repository
4. Deploy!

**Or use CLI:**

```bash
npm install -g vercel
vercel
```

## 🎨 Quick Theme Customization

Edit `tailwind.config.ts` colors:

```typescript
colors: {
  primary: {
    light: "#YOUR_COLOR",
    dark: "#YOUR_COLOR",
  }
}
```

## 📱 Test on Mobile

```bash
# Get your local IP
ipconfig getifaddr en0  # Mac
hostname -I             # Linux

# Access from phone
http://YOUR_IP:3000
```

## ✅ Pre-Deploy Checklist

- [ ] All personal info updated
- [ ] Resume PDF added
- [ ] Social links working
- [ ] Contact form tested
- [ ] Tested on mobile
- [ ] Images optimized
- [ ] No console errors
- [ ] Theme toggle works

## 🆘 Common Issues

**Port already in use:**
```bash
lsof -ti:3000 | xargs kill -9
npm run dev
```

**Module not found:**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Build errors:**
```bash
npm run lint
# Fix any TypeScript/ESLint errors
npm run build
```

## 📚 Next Steps

1. Add Google Analytics
2. Set up contact form backend
3. Add blog section
4. Implement real-time animations
5. Add testimonials section

---

Need help? Check the full README.md or open an issue!
