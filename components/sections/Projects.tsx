"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    name: "Hydrotek Water Management",
    description:
      "React Native mobile app for water management with authentication flows, real-time monitoring, and payment gateway integration.",
    tech: ["React Native", "Firebase", "REST API", "Payment Gateway"],
    github: "https://github.com/veramasa/hydrotek-app",
    demo: "https://hydrotek-demo.vercel.app",
  },
  {
    name: "CNC Machine Monitoring System",
    description:
      "Advanced Python-based HMI simulator parsing MPF files from FANUC and Siemens controllers with real-time production tracking and MySQL integration.",
    tech: ["Python", "Flask", "MySQL", "FOCAS2", "Industrial IoT"],
    github: "https://github.com/veramasa/cnc-monitor",
    demo: null,
  },
  {
    name: "LPG Delivery Management",
    description:
      "Comprehensive Flutter application with ERP modules for LPG distribution, vehicle tracking with Google Maps, and customer management.",
    tech: ["Flutter", "Firebase", "Google Maps API", "Provider"],
    github: "https://github.com/veramasa/lpg-delivery",
    demo: null,
  },
  {
    name: "Industrial Dashboard",
    description:
      "Real-time data visualization dashboard for manufacturing facilities tracking OEE metrics, energy consumption, and production analytics.",
    tech: ["Next.js", "TypeScript", "Chart.js", "WebSocket"],
    github: "https://github.com/veramasa/industrial-dashboard",
    demo: "https://industrial-dashboard-demo.vercel.app",
  },
  {
    name: "Payment Gateway Integration Suite",
    description:
      "Universal payment gateway integration module supporting PhiCommerce, Paytm, and Razorpay with secure transaction handling.",
    tech: ["React Native", "Node.js", "REST API", "Payment SDKs"],
    github: "https://github.com/veramasa/payment-gateway-suite",
    demo: null,
  },
  {
    name: "Railway Axle Counter System",
    description:
      "Safety-critical electronics project using STM32 microcontrollers for signal generation requiring SIL-4 safety certification.",
    tech: ["STM32", "C/C++", "Embedded Systems", "Safety Protocols"],
    github: null,
    demo: null,
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section-padding">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-center text-muted-light dark:text-muted-dark max-w-2xl mx-auto mb-16">
            A selection of projects showcasing expertise in mobile development, web
            applications, and industrial automation
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, y: 30 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
                }
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-surface-light dark:bg-surface-dark rounded-xl p-6 border border-gray-200 dark:border-gray-800 card-hover"
              >
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary-light dark:group-hover:text-primary-dark transition-colors">
                  {project.name}
                </h3>
                <p className="text-muted-light dark:text-muted-dark mb-4 text-sm">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs bg-background-light dark:bg-background-dark rounded-full border border-gray-200 dark:border-gray-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-muted-light dark:text-muted-dark hover:text-primary-light dark:hover:text-primary-dark transition-colors"
                    >
                      <Github className="h-4 w-4" />
                      Code
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-muted-light dark:text-muted-dark hover:text-primary-light dark:hover:text-primary-dark transition-colors"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
