# Modern Portfolio Website

A professional, responsive portfolio website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## ✨ Features

- **Modern Design**: Clean, professional UI with distinctive aesthetics
- **Dark/Light Theme**: Seamless theme switching with smooth transitions
- **Fully Responsive**: Mobile-first design that works on all devices
- **Smooth Animations**: Framer Motion powered animations and transitions
- **SEO Optimized**: Meta tags and semantic HTML for better search visibility
- **Accessible**: Built with accessibility best practices
- **Performance**: Optimized for fast loading and smooth scrolling

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Theme**: next-themes

## 📦 Installation

1. **Clone or extract the project**

```bash
cd portfolio
```

2. **Install dependencies**

```bash
npm install
```

3. **Run the development server**

```bash
npm run dev
```

4. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000)

## 🚀 Build & Deploy

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will automatically detect Next.js and deploy

**Or use Vercel CLI:**

```bash
npm install -g vercel
vercel
```

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout with theme provider
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles
├── components/
│   ├── sections/
│   │   ├── Hero.tsx         # Hero section
│   │   ├── About.tsx        # About section
│   │   ├── Projects.tsx     # Projects section
│   │   ├── Experience.tsx   # Experience timeline
│   │   └── Contact.tsx      # Contact form
│   ├── Navbar.tsx           # Navigation with active highlighting
│   ├── Footer.tsx           # Footer component
│   ├── ThemeProvider.tsx    # Theme context provider
│   └── ThemeToggle.tsx      # Theme toggle button
├── public/                  # Static assets
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

## 🎨 Customization

### Update Personal Information

1. **Hero Section** (`components/sections/Hero.tsx`)
   - Change name and title
   - Update introduction text
   - Modify resume link

2. **About Section** (`components/sections/About.tsx`)
   - Update professional summary
   - Modify skills list
   - Change highlights

3. **Projects Section** (`components/sections/Projects.tsx`)
   - Add/remove projects
   - Update project details
   - Change GitHub/demo links

4. **Experience Section** (`components/sections/Experience.tsx`)
   - Update work history
   - Modify responsibilities
   - Change company details

5. **Contact Section** (`components/sections/Contact.tsx`)
   - Update email address
   - Change social media links
   - Customize contact form

### Customize Theme Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    light: "#2563eb",  // Your primary color (light mode)
    dark: "#60a5fa",   // Your primary color (dark mode)
  },
  // ... more colors
}
```

### Change Fonts

Edit `app/globals.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Your+Font&display=swap');

:root {
  --font-sans: 'Your Font', sans-serif;
  --font-display: 'Your Display Font', sans-serif;
}
```

## 📱 Sections Overview

### 1. Home (Hero)
- Eye-catching introduction
- Name and role
- Call-to-action buttons
- Animated background elements

### 2. About
- Professional summary
- Skills showcase
- What I do highlights
- Technical expertise

### 3. Projects
- Grid layout of projects
- Project cards with hover effects
- Tech stack tags
- GitHub and live demo links

### 4. Experience
- Timeline-style layout
- Company and role information
- Duration and location
- Key responsibilities

### 5. Contact
- Contact form with validation
- Social media links
- Contact information cards
- Success state handling

## 🎯 Features Explained

### Sticky Navbar
- Fixed position with scroll detection
- Active section highlighting
- Smooth scrolling to sections
- Mobile responsive menu

### Theme Toggle
- Smooth transitions between themes
- Persists user preference
- System theme detection
- No flash of unstyled content

### Animations
- Scroll-triggered animations
- Hover effects on cards
- Smooth page transitions
- Motion-reduced for accessibility

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 📝 Environment Variables

No environment variables required for basic setup. If you add form backend or analytics:

Create `.env.local`:

```env
NEXT_PUBLIC_FORM_ENDPOINT=your_form_endpoint
NEXT_PUBLIC_GA_ID=your_google_analytics_id
```

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## 💡 Tips

1. **Replace placeholder content** with your actual information
2. **Add your resume** to `/public/resume.pdf`
3. **Optimize images** before adding to project
4. **Test on multiple devices** before deploying
5. **Update meta tags** in `app/layout.tsx` for better SEO

## 📧 Support

For questions or issues, please open an issue on GitHub or contact via the portfolio contact form.

---

Built with ❤️ using Next.js and TypeScript
