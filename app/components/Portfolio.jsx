"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Head from "next/head";
import {
  FaLinkedin,
  FaGithub,
  FaEnvelope,
  FaPhone,
  FaFileAlt,
} from "react-icons/fa";

// GOOGLE FONTS & THEME BOOTSTRAP
const googleFontsUrl =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap";

export default function Portfolio() {
  const [mounted, setMounted] = useState(false);
  const [darkMode, setDarkMode] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    } else if (saved === "light") {
      setDarkMode(false);
      document.documentElement.classList.remove("dark");
    } else {
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      setDarkMode(prefersDark);
      document.documentElement.classList.toggle("dark", prefersDark);
    }
  }, []);
  useEffect(() => {
    if (darkMode === null) return;
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const contacts = [
    {
      icon: <FaLinkedin />,
      url: "https://www.linkedin.com/in/narendra-reddy-83414b197/",
      label: "LinkedIn",
      display: "LinkedIn",
      external: true,
    },
    {
      icon: <FaGithub />,
      url: "https://github.com/Narireddy779",
      label: "GitHub",
      display: "GitHub",
      external: true,
    },
    {
      icon: <FaEnvelope />,
      url: "mailto:narendradev266@gmail.com",
      label: "Email",
      display: "Email",
    },
    {
      icon: <FaPhone />,
      url: "tel:+919440437779",
      label: "Phone",
      display: "Call",
    },
    {
      icon: <FaFileAlt />,
      url: "https://drive.google.com/file/d/1ix9nHG6NNBd8cK9G6oBi6ZCtTGV1high/view?usp=drive_link",
      label: "Resume",
      display: "Resume",
      external: true,
    },
  ];

  const menuVariants = {
    hidden: { y: -20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.3 } },
    exit: { y: -20, opacity: 0, transition: { duration: 0.2 } },
  };
  const bgGradient =
    "bg-gradient-to-br from-gray-50 via-blue-50 to-gray-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900";

  if (!mounted || darkMode === null) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="text-xl">Loading...</span>
      </div>
    );
  }

  return (
    <div>
      <Head>
        {/* Google Fonts: Inter (professional, modern) */}
        <link href={googleFontsUrl} rel="stylesheet" />
        {/* Apply theme before page renders, prevents flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var ls = localStorage.getItem('theme');
                  if (ls === 'dark' || (!ls && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch(_) {}
              })();
            `,
          }}
        />
        <title>Narendra Reddy - Portfolio</title>
        <meta
          name="description"
          content="Java Backend | Microservices | Kafka | Distributed Systems"
        />
        <meta
          name="keywords"
          content="Java Developer, Spring Boot, Microservices, Kafka, Distributed Systems"
        />
        {/* Professional font and anti-aliasing globally */}
        <style>{`
          html, body {
            font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif !important;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: auto;
            font-size: 17px;
            letter-spacing: 0.01em;
          }
        `}</style>
      </Head>
      <div
        className={`min-h-screen ${bgGradient} text-gray-900 dark:text-white`}
        style={{
          fontFamily:
            "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif",
        }}
      >
        {/* NAVBAR */}
        <header className="fixed top-0 left-0 w-full z-50 bg-white/90 dark:bg-gray-900/95 backdrop-blur shadow-md">
          <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
            <h1
              className="text-3xl lg:text-2xl font-extrabold tracking-wide text-blue-600 dark:text-blue-300"
              style={{ letterSpacing: 1 }}
            >
              Narendra
            </h1>
            <nav className="hidden md:flex gap-8 text-lg font-medium">
              <a
                href="#about"
                className="hover:text-blue-500 transition-colors"
              >
                About
              </a>
              <a href="#highlights" className="hover:text-blue-500">
                Highlights
              </a>
              <a href="#techstack" className="hover:text-blue-500">
                Tech Stack
              </a>
              <a href="#projects" className="hover:text-blue-500">
                Projects
              </a>
              <a href="#achievements" className="hover:text-blue-500">
                Achievements
              </a>
              <a href="#education" className="hover:text-blue-500">
                Education
              </a>
              <a href="#certifications" className="hover:text-blue-500">
                Certifications
              </a>
            </nav>
            <div className="flex items-center space-x-2">
              <button
                aria-label="Toggle theme"
                onClick={() => setDarkMode((x) => !x)}
                className="p-2 bg-gray-200 dark:bg-gray-700 rounded-full focus:outline-none hover:scale-110 transition-transform"
                title={
                  darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"
                }
              >
                {darkMode ? (
                  <span role="img" aria-label="light mode">
                    🌞
                  </span>
                ) : (
                  <span role="img" aria-label="dark mode">
                    🌙
                  </span>
                )}
              </button>
              <button
                onClick={() => setMenuOpen((m) => !m)}
                className="md:hidden ml-2 p-2 rounded hover:bg-blue-50 dark:hover:bg-gray-600 transition"
                aria-label="Open menu"
              >
                <span className="text-2xl">☰</span>
              </button>
            </div>
          </div>
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                variants={menuVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-gray-900 shadow-lg py-4 px-8 z-40"
              >
                <nav className="flex flex-col gap-5 text-lg">
                  <a href="#about" onClick={() => setMenuOpen(false)}>
                    About
                  </a>
                  <a href="#highlights" onClick={() => setMenuOpen(false)}>
                    Highlights
                  </a>
                  <a href="#techstack" onClick={() => setMenuOpen(false)}>
                    Tech Stack
                  </a>
                  <a href="#projects" onClick={() => setMenuOpen(false)}>
                    Projects
                  </a>
                  <a href="#achievements" onClick={() => setMenuOpen(false)}>
                    Achievements
                  </a>
                  <a href="#education" onClick={() => setMenuOpen(false)}>
                    Education
                  </a>
                  <a href="#certifications" onClick={() => setMenuOpen(false)}>
                    Certifications
                  </a>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* HERO / ABOUT */}
        <motion.section
          id="about"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="pt-32 md:pt-36 pb-8 mx-auto max-w-4xl px-6 text-center"
        >
          <motion.img
            src="/profile.jpg"
            alt="Narendra Reddy"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-36 h-36 md:w-48 md:h-48 rounded-full object-cover border-4 border-blue-500 shadow-xl mx-auto mb-6"
          />
          <h1
            className="text-4xl md:text-5xl font-extrabold mb-1 tracking-tight"
            style={{ fontWeight: 800 }}
          >
            Narendra Reddy
          </h1>
          <h2
            className="text-xl md:text-2xl font-semibold text-blue-500 dark:text-blue-300 mb-3"
            style={{ fontWeight: 600 }}
          >
            Software Engineer – Backend Specialist
          </h2>
          <p
            className="max-w-2xl mx-auto mb-4 text-base md:text-lg font-semibold text-blue-700 dark:text-blue-200"
            style={{ fontWeight: 600 }}
          >
            Java • Spring Boot • Microservices • Kafka • Distributed Systems •
            CI/CD
          </p>
          <p
            className="max-w-2xl mx-auto text-lg text-gray-700 dark:text-gray-200 mb-6 leading-relaxed"
            style={{ fontWeight: 500 }}
          >
            Software Engineer with 3+ years of backend development experience,
            specializing in building high-performance, scalable applications.
            Passionate about delivering value through robust software
            engineering, clean APIs, and effective collaboration in dynamic tech
            environments.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-2">
            {contacts.map(({ icon, url, display, label, external }) => (
              <a
                key={label}
                href={url}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="flex items-center gap-2 px-4 py-2 rounded bg-blue-100 dark:bg-blue-900 hover:bg-blue-200 hover:dark:bg-blue-800 text-blue-800 dark:text-blue-100 font-semibold shadow transition"
                title={label}
                style={{ fontWeight: 500 }}
              >
                <span className="text-xl">{icon}</span>
                <span className="hidden sm:inline">{display}</span>
              </a>
            ))}
          </div>
        </motion.section>

        {/* HIGHLIGHTS (TECHNICAL HIGHLIGHTS/BULLETS) */}
        <section id="highlights" className="max-w-4xl mx-auto py-8 px-6">
          <h2 className="text-3xl font-extrabold mb-6 text-blue-700 dark:text-blue-400 text-center">
            Highlights
          </h2>
          <ul className="list-disc ml-8 space-y-2 text-base text-gray-800 dark:text-gray-200">
            <li>
              Extensive experience designing and developing backend applications
              using Java, Spring Boot, and Hibernate/JPA.
            </li>
            <li>
              Designed, developed, tested, deployed and maintained microservices
              architecture with a strong focus on reliability and scalability.
            </li>
            <li>
              Hands-on operational knowledge of Kafka and asynchronous
              distributed messaging in production environments.
            </li>
            <li>
              Skilled in troubleshooting, optimizing, monitoring, and
              remediation of microservices.
            </li>
            <li>
              Delivered REST APIs and integrations using Apache Kafka, Spring
              JPA, and related tech stack; handled production bugs effectively.
            </li>
          </ul>
        </section>

        {/* TECH STACK */}
        <section id="techstack" className="max-w-4xl mx-auto py-8 px-6">
          <h2 className="text-3xl font-extrabold mb-6 text-blue-700 dark:text-blue-400 text-center">
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-4 justify-center text-base">
            {[
              "Java",
              "Spring Boot",
              "Microservices",
              "REST API Services",
              "Kafka",
              "Hibernate JPA",
              "Spring Data JPA",
              "Docker",
              "Kubernetes",
              "Jenkins & CI/CD",
              "SQL",
            ].map((tech) => (
              <span
                key={tech}
                className="bg-blue-100 dark:bg-blue-900 px-4 py-2 rounded-md font-semibold text-blue-800 dark:text-blue-200"
                style={{ fontWeight: 600, fontSize: "1rem" }}
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="bg-white dark:bg-gray-800 py-12 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-extrabold mb-7 text-blue-700 dark:text-blue-400 text-center">
              Projects
            </h2>
            <div className="grid md:grid-cols-2 gap-7">
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="bg-gray-50 dark:bg-gray-900 border border-blue-100 dark:border-gray-700 rounded-xl p-6 shadow-lg"
              >
                <h3
                  className="text-xl font-bold mb-2 text-blue-500"
                  style={{ fontWeight: 700 }}
                >
                  Healthcare Benefits Enrollment Platform – Alight Solutions
                </h3>
                <p
                  className="text-gray-800 dark:text-gray-200 text-base"
                  style={{ fontWeight: 500 }}
                >
                  Developed and enhanced backend services for a high-traffic
                  healthcare benefits enrollment platform serving major US
                  clients. Designed and implemented new eligibility logic,
                  configuration-driven microservices, robust API improvements,
                  advanced validation layers, and comprehensive exception
                  handling using(
                  <code className="bg-gray-200 dark:bg-gray-700 px-1.5 py-0.5 rounded">
                    @RestControllerAdvice
                  </code>
                  ). Tech: Java, Spring Boot, REST, Postman, JUnit.
                </p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="bg-gray-50 dark:bg-gray-900 border border-blue-100 dark:border-gray-700 rounded-xl p-6 shadow-lg"
              >
                <h3
                  className="text-xl font-bold mb-2 text-blue-500"
                  style={{ fontWeight: 700 }}
                >
                  DIGI Bank (DBS Singapore) – ORP Reconciliation Engine
                </h3>
                <p
                  className="text-gray-800 dark:text-gray-200 text-base"
                  style={{ fontWeight: 500 }}
                >
                  Engineered a multi-source reconciliation engine (Kafka, CSV,
                  TXT) with robust maker–checker flow, reporting, and alerting.
                  Used Java, Spring Boot, Kafka, REST; handled entire dev cycle
                  including CI/CD, production support.
                </p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="bg-gray-50 dark:bg-gray-900 border border-blue-100 dark:border-gray-700 rounded-xl p-6 shadow-lg md:col-span-2"
              >
                <h3
                  className="text-xl font-bold mb-2 text-blue-500"
                  style={{ fontWeight: 700 }}
                >
                  Elite Healthcare – Workflow Automation
                </h3>
                <p
                  className="text-gray-800 dark:text-gray-200 text-base"
                  style={{ fontWeight: 500 }}
                >
                  Developed microservices and real-time Kafka streams for
                  workflow automation, boosting scale and accuracy. Used
                  Jenkins, Docker, Kubernetes for error-free deployments.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ACHIEVEMENTS */}
        <section id="achievements" className="max-w-4xl mx-auto py-12 px-6">
          <h2 className="text-3xl font-extrabold mb-6 text-blue-700 dark:text-blue-400 text-center">
            Achievements
          </h2>
          <ul className="list-disc ml-8 space-y-3 text-base md:text-lg text-gray-700 dark:text-gray-200">
            <li>
              <b>Rising Star:</b> Awarded in recognition of excellent
              performance.
            </li>
            <li>
              <b>Release Reliability:</b> Recognized by the team for timely
              delivery of critical releases with zero rollback.
            </li>
            <li>
              <b>Top Performer:</b> Consistently exceeded backend delivery
              targets for two consecutive years at Alight Solutions.
            </li>
            <li>
              Automated 70%+ of legacy processes for a Fortune 500 client,
              reducing human intervention and improving accuracy.
            </li>
            <li>
              Delivered a critical reconciliation module for DBS Singapore,
              earning client appreciation and rapid UAT approval.
            </li>
          </ul>
        </section>

        {/* EDUCATION */}
        <section id="education" className="max-w-4xl mx-auto p-8 py-12">
          <h2 className="text-3xl font-extrabold mb-6 text-blue-700 dark:text-blue-400 text-center">
            Education
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow border border-blue-100 dark:border-gray-700">
              <h3 className="text-xl font-bold" style={{ fontWeight: 700 }}>
                Saveetha School of Engineering
              </h3>
              <p className="font-semibold">B.E ECE (2018 - 2022)</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow border border-blue-100 dark:border-gray-700">
              <h3 className="text-xl font-bold" style={{ fontWeight: 700 }}>
                Sri Chaitanya Junior College
              </h3>
              <p className="font-semibold">Intermediate (2016 - 2018)</p>
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section id="certifications" className="max-w-4xl mx-auto py-12 px-6">
          <h2 className="text-3xl font-extrabold mb-6 text-blue-700 dark:text-blue-400 text-center">
            Certifications
          </h2>
          <ul className="list-disc ml-8 space-y-2 text-base md:text-lg text-gray-700 dark:text-gray-200">
            <li>Java Spring Boot Developer – Udemy</li>
            <li>Kafka Fundamentals – Udemy</li>
            <li>Microservices Architecture – Coursera</li>
          </ul>
        </section>

        <footer
          className="bg-gray-900 text-white py-8 text-center"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          <div className="flex flex-wrap justify-center gap-4 mb-2">
            {contacts
              .slice(0, 4)
              .map(({ icon, url, display, label, external }) => (
                <a
                  key={label}
                  href={url}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-2 px-3 py-1 rounded hover:bg-blue-100 dark:hover:bg-blue-800 text-blue-300 font-semibold transition"
                  title={label}
                  style={{ fontWeight: 500 }}
                >
                  <span className="text-lg">{icon}</span>
                  <span className="hidden sm:inline">{display}</span>
                </a>
              ))}
          </div>
          <p className="tracking-wide mt-2" style={{ fontWeight: 400 }}>
            &copy; {new Date().getFullYear()} Narendra Reddy. All Rights
            Reserved.
          </p>
        </footer>
      </div>
    </div>
  );
}
