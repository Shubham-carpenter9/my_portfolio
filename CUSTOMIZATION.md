# 🎨 Detailed Customization Guide

This guide will help you personalize every aspect of your portfolio.

## 📝 Content Customization

### 1. Personal Branding

**File: `app/layout.tsx`**

Update the metadata for SEO:

```typescript
export const metadata: Metadata = {
  title: "Your Name - Your Title",
  description: "Brief description about you",
  keywords: ["Your", "Skills", "Here"],
  authors: [{ name: "Your Name" }],
};
```

**File: `components/Navbar.tsx` & `components/Footer.tsx`**

Update your name/brand:

```typescript
// In Navbar.tsx
<Link href="/" className="text-2xl font-display font-bold gradient-text">
  YourName
</Link>

// In Footer.tsx
<h3 className="text-2xl font-display font-bold gradient-text mb-3">
  YourName
</h3>
```

### 2. Hero Section

**File: `components/sections/Hero.tsx`**

```typescript
// Change your name
<span className="gradient-text">Your Name</span>

// Update your title
<h2>Your Professional Title</h2>

// Modify introduction
<p>Your compelling introduction text...</p>

// Update resume link
<a href="/your-resume.pdf" download>
```

### 3. About Section

**File: `components/sections/About.tsx`**

Update the professional summary:

```typescript
<p className="text-muted-light dark:text-muted-dark mb-4">
  Your first paragraph about yourself...
</p>
```

Modify skills array:

```typescript
const skills = [
  { name: "Your Skill", category: "Category" },
  { name: "Another Skill", category: "Category" },
  // Add or remove skills
];
```

Update highlights:

```typescript
const highlights = [
  {
    icon: YourIcon,
    title: "Your Specialty",
    description: "Description of what you do",
  },
  // Modify all 4 highlights
];
```

### 4. Projects Section

**File: `components/sections/Projects.tsx`**

Add your projects:

```typescript
const projects = [
  {
    name: "Project Name",
    description: "Brief description of the project",
    tech: ["Tech1", "Tech2", "Tech3"],
    github: "https://github.com/yourusername/project",
    demo: "https://yourproject.com", // or null if no demo
  },
  // Add more projects
];
```

### 5. Experience Section

**File: `components/sections/Experience.tsx`**

Update work experience:

```typescript
const experiences = [
  {
    company: "Company Name",
    role: "Your Role",
    duration: "Start - End",
    location: "Location",
    responsibilities: [
      "Responsibility 1",
      "Responsibility 2",
      // Add 3-5 responsibilities per role
    ],
  },
  // Add more experiences
];
```

### 6. Contact Section

**File: `components/sections/Contact.tsx`**

Update contact information:

```typescript
const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "your.email@example.com",
    href: "mailto:your.email@example.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "/in/yourusername",
    href: "https://linkedin.com/in/yourusername",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "@yourusername",
    href: "https://github.com/yourusername",
  },
];
```

### 7. Footer Links

**File: `components/Footer.tsx`**

Update social links:

```typescript
const socialLinks = [
  { icon: Github, href: "https://github.com/yourusername", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/yourusername", label: "LinkedIn" },
  { icon: Mail, href: "mailto:your.email@example.com", label: "Email" },
];
```

## 🎨 Visual Customization

### Change Color Scheme

**File: `tailwind.config.ts`**

```typescript
colors: {
  primary: {
    light: "#2563eb",  // Change to your brand color
    dark: "#60a5fa",   // Lighter version for dark mode
  },
  background: {
    light: "#ffffff",  // Light mode background
    dark: "#0a0a0a",   // Dark mode background
  },
  // Modify other colors as needed
}
```

### Change Fonts

**File: `app/globals.css`**

Replace Google Fonts import:

```css
@import url('https://fonts.googleapis.com/css2?family=Your+Font:wght@400;600;700&display=swap');

:root {
  --font-sans: 'Your Font', system-ui, sans-serif;
  --font-display: 'Your Display Font', sans-serif;
}
```

Update Tailwind config:

```typescript
fontFamily: {
  sans: ["var(--font-sans)"],
  display: ["var(--font-display)"],
}
```

### Modify Animations

**File: `tailwind.config.ts`**

Add custom animations:

```typescript
animation: {
  "your-animation": "yourAnimation 1s ease-in-out",
},
keyframes: {
  yourAnimation: {
    "0%": { /* start state */ },
    "100%": { /* end state */ },
  },
}
```

## 🖼️ Adding Images

### Profile Photo

1. Add image to `/public/profile.jpg`
2. Update Hero section:

```typescript
<Image
  src="/profile.jpg"
  alt="Your Name"
  width={300}
  height={300}
  className="rounded-full"
/>
```

### Project Screenshots

1. Add images to `/public/projects/`
2. Update Projects section:

```typescript
{
  name: "Project Name",
  image: "/projects/project-screenshot.jpg",
  // ... other fields
}
```

## 📱 Adding New Sections

### Template for New Section

```typescript
"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function YourSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="your-section" className="section-padding">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-4">
            Your <span className="gradient-text">Section</span>
          </h2>
          {/* Your content here */}
        </motion.div>
      </div>
    </section>
  );
}
```

### Add to Navigation

**File: `components/Navbar.tsx`**

```typescript
const navLinks = [
  // ... existing links
  { name: "YourSection", href: "#your-section" },
];
```

**File: `app/page.tsx`**

```typescript
import YourSection from "@/components/sections/YourSection";

export default function Home() {
  return (
    <>
      {/* ... existing sections */}
      <YourSection />
    </>
  );
}
```

## 🔌 Adding Integrations

### Google Analytics

1. Install package:

```bash
npm install @next/third-parties
```

2. Add to layout:

```typescript
import { GoogleAnalytics } from '@next/third-parties/google'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <GoogleAnalytics gaId="G-YOUR-ID" />
      </body>
    </html>
  )
}
```

### Contact Form Backend

Update `components/sections/Contact.tsx`:

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsSubmitting(true);

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      setIsSubmitted(true);
      // Reset form
    }
  } catch (error) {
    console.error('Error:', error);
  } finally {
    setIsSubmitting(false);
  }
};
```

## 🎯 Performance Optimization

### Image Optimization

Use Next.js Image component:

```typescript
import Image from 'next/image';

<Image
  src="/your-image.jpg"
  alt="Description"
  width={800}
  height={600}
  loading="lazy"
/>
```

### Font Optimization

Preload fonts in layout:

```typescript
<link
  rel="preload"
  href="/fonts/your-font.woff2"
  as="font"
  type="font/woff2"
  crossOrigin="anonymous"
/>
```

## 📦 Additional Features

### Add Blog Section

1. Create `/app/blog/page.tsx`
2. Add blog posts in `/content/blog/`
3. Use MDX for rich content

### Add Testimonials

Create new component:

```typescript
const testimonials = [
  {
    name: "Client Name",
    role: "Their Role",
    content: "Testimonial text...",
    image: "/testimonials/client.jpg",
  },
];
```

### Add Resume Viewer

Install PDF viewer:

```bash
npm install react-pdf
```

Create resume modal component.

## 🚀 Deployment Optimizations

### Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=https://yoursite.com
NEXT_PUBLIC_GA_ID=your-ga-id
```

### Vercel Configuration

Create `vercel.json`:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        }
      ]
    }
  ]
}
```

---

## 💡 Pro Tips

1. **Keep it Simple**: Don't overcrowd with too much information
2. **Be Consistent**: Use the same tone throughout
3. **Test Everything**: Check on multiple devices and browsers
4. **Update Regularly**: Keep your projects and experience current
5. **Get Feedback**: Ask friends/colleagues to review before launching
6. **Monitor Performance**: Use Lighthouse to check scores
7. **Backup**: Keep your code in version control (Git)

---

Need more help? Check out:
- Next.js Documentation: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- Framer Motion: https://www.framer.com/motion/
