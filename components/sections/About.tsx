"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code, Smartphone, Database, Cpu } from "lucide-react";

const skills = [
  { name: "React", category: "Frontend" },
  { name: "React Native", category: "Mobile" },
  { name: "Next.js", category: "Frontend" },
  { name: "Flutter", category: "Mobile" },
  { name: "TypeScript", category: "Language" },
  { name: "JavaScript", category: "Language" },
  { name: "Python", category: "Backend" },
  { name: "Flask", category: "Backend" },
  { name: "Firebase", category: "Backend" },
  { name: "MySQL", category: "Database" },
  { name: "REST APIs", category: "Backend" },
  { name: "Git", category: "Tools" },
];

const highlights = [
  {
    icon: Smartphone,
    title: "Mobile Development",
    description:
      "Expert in building cross-platform mobile applications using React Native and Flutter with seamless user experiences.",
  },
  {
    icon: Code,
    title: "Web Development",
    description:
      "Creating modern, responsive web applications with React, Next.js, and Python backend services.",
  },
  {
    icon: Cpu,
    title: "Industrial Automation",
    description:
      "Specialized in CNC machine monitoring, FANUC/Siemens controllers, and manufacturing optimization systems.",
  },
  {
    icon: Database,
    title: "Full Stack Solutions",
    description:
      "End-to-end development from database design to API integration and deployment on cloud platforms.",
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-surface-light dark:bg-surface-dark">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-center text-muted-light dark:text-muted-dark max-w-2xl mx-auto mb-16">
            A passionate technology consultant with expertise in building scalable
            applications and innovative solutions
          </p>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div>
              <h3 className="text-2xl font-bold mb-4">Professional Summary</h3>
              <p className="text-muted-light dark:text-muted-dark mb-4">
                Technology consultant and developer with extensive experience in
                mobile and web application development, specializing in industrial
                automation and custom software solutions.
              </p>
              <p className="text-muted-light dark:text-muted-dark mb-4">
                Operating Veramasa Technologies, I serve clients across manufacturing,
                LPG distribution, and various business sectors, delivering innovative
                solutions that optimize operations and enhance user experiences.
              </p>
              <p className="text-muted-light dark:text-muted-dark">
                My expertise spans React Native, Flutter, Python Flask APIs, and
                specialized systems like CNC machine monitoring with real-time data
                collection and analytics.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-6">What I Do</h3>
              <div className="grid grid-cols-1 gap-4">
                {highlights.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 20 }}
                    animate={
                      isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }
                    }
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex gap-4 p-4 rounded-lg bg-background-light dark:bg-background-dark"
                  >
                    <div className="flex-shrink-0">
                      <div className="p-3 rounded-lg bg-primary-light/10 dark:bg-primary-dark/10">
                        <item.icon className="h-6 w-6 text-primary-light dark:text-primary-dark" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{item.title}</h4>
                      <p className="text-sm text-muted-light dark:text-muted-dark">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-center mb-8">
              Technical Skills
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={
                    isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }
                  }
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="px-5 py-3 bg-background-light dark:bg-background-dark rounded-lg border border-gray-200 dark:border-gray-800 hover:border-primary-light dark:hover:border-primary-dark transition-colors"
                >
                  <span className="font-medium">{skill.name}</span>
                  <span className="text-xs text-muted-light dark:text-muted-dark ml-2">
                    {skill.category}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
