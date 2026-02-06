"use client";

import { motion } from "framer-motion";
import { Download, Mail, ArrowRight } from "lucide-react";

export default function Hero() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center section-padding pt-32"
    >
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">
              Hi, I'm{" "}
              <span className="gradient-text">Veramasa</span>
            </h1>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl md:text-3xl font-semibold mb-6 text-muted-light dark:text-muted-dark"
          >
            Full Stack Developer & Technology Consultant
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl mb-12 text-muted-light dark:text-muted-dark max-w-2xl mx-auto"
          >
            Crafting innovative mobile and web solutions with expertise in React
            Native, Flutter, Python, and industrial automation systems. Transforming
            ideas into powerful digital experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary-light dark:bg-primary-dark text-white rounded-lg font-semibold hover:opacity-90 transition-all hover:scale-105"
            >
              <Download className="h-5 w-5" />
              Download Resume
            </a>
            <button
              onClick={scrollToContact}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-surface-light dark:bg-surface-dark border-2 border-primary-light dark:border-primary-dark text-primary-light dark:text-primary-dark rounded-lg font-semibold hover:bg-primary-light/10 dark:hover:bg-primary-dark/10 transition-all hover:scale-105"
            >
              <Mail className="h-5 w-5" />
              Contact Me
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>

          {/* Floating elements */}
          <motion.div
            animate={{
              y: [0, -20, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-1/4 left-10 w-20 h-20 bg-primary-light/10 dark:bg-primary-dark/10 rounded-full blur-2xl"
          />
          <motion.div
            animate={{
              y: [0, 20, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-1/4 right-10 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl"
          />
        </div>
      </div>
    </section>
  );
}
