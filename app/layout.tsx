import type { Metadata } from "next";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shubham - Full Stack Developer & Technology Consultant",
  description:
    "Portfolio of Shubham - Expert in React Native, Flutter, Python, and Industrial Automation Solutions",
  keywords: [
    "Full Stack Developer",
    "React Native",
    "Flutter",
    "Python",
    "Industrial Automation",
    "CNC Monitoring",
  ],
  authors: [{ name: "Shubham" }],
  openGraph: {
    title: "Shubham - Full Stack Developer & Technology Consultant",
    description:
      "Portfolio showcasing expertise in mobile development, web applications, and industrial automation systems",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
