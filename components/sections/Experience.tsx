"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    company: "Veramasa Technologies",
    role: "Founder & Lead Developer",
    duration: "2020 - Present",
    location: "Indore, India",
    responsibilities: [
      "Founded and operate technology consultancy serving manufacturing, LPG distribution, and business sectors",
      "Lead development of mobile applications using React Native and Flutter for diverse client needs",
      "Design and implement industrial automation solutions including CNC machine monitoring systems",
      "Architect full-stack applications with Python Flask APIs and MySQL databases",
      "Manage end-to-end project delivery from requirements gathering to deployment and maintenance",
    ],
  },
  {
    company: "Various Client Projects",
    role: "Full Stack Developer & Consultant",
    duration: "2018 - 2020",
    location: "Remote & On-site",
    responsibilities: [
      "Developed custom ERP modules for LPG delivery management with real-time tracking",
      "Implemented payment gateway integrations (PhiCommerce, Paytm, Razorpay) for mobile apps",
      "Built React Native authentication systems with Firebase integration",
      "Created industrial dashboards with real-time data visualization and analytics",
      "Collaborated with manufacturing facilities to optimize production tracking systems",
    ],
  },
  {
    company: "Electronics & Embedded Systems",
    role: "Embedded Systems Developer",
    duration: "2016 - 2018",
    location: "India",
    responsibilities: [
      "Developed railway axle counter systems requiring SIL-4 safety certification",
      "Programmed STM32 microcontrollers for signal generation and processing",
      "Worked with industrial control systems and safety-critical applications",
      "Implemented real-time embedded software for transportation infrastructure",
      "Ensured compliance with international safety standards for railway systems",
    ],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="experience"
      className="section-padding bg-surface-light dark:bg-surface-dark"
    >
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-center text-muted-light dark:text-muted-dark max-w-2xl mx-auto mb-16">
            Professional journey building innovative solutions across multiple
            industries
          </p>

          <div className="max-w-4xl mx-auto">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -50 }}
                animate={
                  isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }
                }
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative pl-8 pb-12 last:pb-0"
              >
                {/* Timeline line */}
                {index !== experiences.length - 1 && (
                  <div className="absolute left-[15px] top-12 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-800" />
                )}

                {/* Timeline dot */}
                <div className="absolute left-0 top-2 w-8 h-8 rounded-full bg-primary-light dark:bg-primary-dark flex items-center justify-center">
                  <Briefcase className="h-4 w-4 text-white" />
                </div>

                <div className="bg-background-light dark:bg-background-dark rounded-xl p-6 border border-gray-200 dark:border-gray-800">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold mb-1">{exp.role}</h3>
                      <p className="text-primary-light dark:text-primary-dark font-semibold">
                        {exp.company}
                      </p>
                    </div>
                    <div className="flex flex-col md:items-end mt-2 md:mt-0">
                      <div className="flex items-center gap-2 text-sm text-muted-light dark:text-muted-dark">
                        <Calendar className="h-4 w-4" />
                        {exp.duration}
                      </div>
                      <p className="text-sm text-muted-light dark:text-muted-dark">
                        {exp.location}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-2">
                    {exp.responsibilities.map((resp, idx) => (
                      <li
                        key={idx}
                        className="flex gap-3 text-sm text-muted-light dark:text-muted-dark"
                      >
                        <span className="text-primary-light dark:text-primary-dark mt-1.5">
                          •
                        </span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
