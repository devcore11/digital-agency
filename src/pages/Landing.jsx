import React, { useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  ArrowRight,
  Users,
  Briefcase,
  Code,
  Mail,
  Star,
  Layers, // New icon for 'Brand Strategy'
  Target, // New icon for 'Digital Marketing'
  Linkedin,
  Twitter,
  Github,
} from "lucide-react";

import { Navbar, Footer } from "../components/index";

import { shop, mobileApp, ecommerce } from "../assets";

// --- Mock Data ---
// (Moved here for better organization in a single file)

const services = [
  {
    icon: Layers,
    title: "Brand Strategy",
    desc: "We craft clear brand strategies that communicate value and connect emotionally.",
  },
  {
    icon: Code,
    title: "Web Development",
    desc: "Custom websites and web apps built for speed, scalability, and style.",
  },
  {
    icon: Target,
    title: "Digital Marketing",
    desc: "Data-driven campaigns that boost engagement and ROI.",
  },
];

const caseStudies = [
  {
    id: 1,
    imgSrc: shop,
    title: "E-commerce Platform Redesign",
    desc: "A complete UI/UX overhaul resulting in a 40% increase in conversions.",
    tags: ["UI/UX", "Web Development"],
  },
  {
    id: 2,
    imgSrc: mobileApp,
    title: "SaaS Marketing Website",
    desc: "Launched a new marketing site that tripled organic lead generation.",
    tags: ["Brand Strategy", "SEO"],
  },
  {
    id: 3,
    imgSrc: ecommerce,
    title: "Mobile App Development",
    desc: "Built a cross-platform mobile app for a fast-growing tech startup.",
    tags: ["Mobile", "Development"],
  },
];

const teamMembers = [
  {
    id: 1,
    imgSrc: "https://i.pravatar.cc/150",
    name: "Alex Johnson",
    role: "Lead Designer",
    socials: {
      linkedin: "#",
      twitter: "#",
    },
  },
  {
    id: 2,
    imgSrc: "https://i.pravatar.cc/180",
    name: "Sarah Chen",
    role: "Lead Developer",
    socials: {
      linkedin: "#",
      github: "#",
    },
  },
  {
    id: 3,
    imgSrc: "https://i.pravatar.cc/200",
    name: "Mike Davis",
    role: "Marketing Director",
    socials: {
      linkedin: "#",
      twitter: "#",
    },
  },
];

// --- Reusable Animated Component ---

/**
 * A wrapper component that fades in its children when they scroll into view.
 */
const AnimatedSection = ({ children, className = "" }) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  return (
    <motion.section
      ref={ref}
      className={className}
      initial="hidden"
      animate={controls}
      variants={{
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, staggerChildren: 0.2 },
        },
        hidden: { opacity: 0, y: 50 },
      }}
    >
      {children}
    </motion.section>
  );
};

export default function Landing() {
  // Motion variants for child elements
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    // We add Inter font preference and a dark theme here
    <div className="bg-black text-neutral-200 font-sans">
      <Navbar />

      {/* ---------------- Hero ---------------- */}
      <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 w-full h-full bg-black/60 z-10"></div>
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-90"
          src="/hero-video.mp4"
        ></video>
        {/* Content */}
        <motion.div
          className="relative z-20 max-w-6xl px-6"
          initial="hidden"
          animate="visible"
          variants={{
            visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
            hidden: { opacity: 0 },
          }}
        >
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-6xl lg:text-8xl font-black mb-6 text-white"
          >
            We Build Digital{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-500">
              Experiences
            </span>{" "}
            That Drive Growth
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-2xl mb-10 text-neutral-300 max-w-3xl mx-auto"
          >
            Helping brands scale with modern design, strategy, and technology.
          </motion.p>
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-4"
          >
            <a
              href="#contact"
              className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-7 py-3 rounded-full font-semibold
                         hover:from-purple-600 hover:to-indigo-700 transition-all duration-300
                         transform hover:scale-105 shadow-lg hover:shadow-indigo-500/30
                         flex items-center gap-2"
            >
              Get Started <ArrowRight size={18} />
            </a>
            <a
              href="#work"
              className="bg-transparent border-2 border-neutral-600 text-neutral-300 px-7 py-3 rounded-full font-semibold
                         hover:bg-neutral-800 hover:border-neutral-700 transition-all duration-300
                         transform hover:scale-105"
            >
              View Case Studies
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* ---------------- Our Services ---------------- */}
      <AnimatedSection
        id="services"
        className="py-24 bg-neutral-900 text-center"
      >
        <motion.h2
          variants={itemVariants}
          className="text-4xl md:text-5xl font-bold mb-16"
        >
          What We Do
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-[1200px] mx-auto px-5 lg:px-20">
          {services.map(({ icon: Icon, title, desc }) => (
            <motion.div
              key={title}
              variants={itemVariants}
              whileHover={{ x: -8 }}
              className="bg-neutral-800 rounded-2xl p-8 text-left border border-neutral-700
                         hover:border-indigo-500/50 transition-all duration-300 group
                         relative overflow-hidden shadow-lg"
            >
              {/* Subtle gradient glow on hover */}
              <div
                className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br
                          from-white/5 to-transparent opacity-0 group-hover:opacity-100 
                          group-hover:-top-1/4 group-hover:-left-1/4 transition-all duration-500"
              ></div>

              <div className="relative z-10">
                <div className="bg-indigo-500/10 text-indigo-400 p-3 rounded-full w-fit mb-5">
                  <Icon size={32} />
                </div>
                <h3 className="text-2xl font-semibold mb-3 text-white">
                  {title}
                </h3>
                <p className="text-neutral-400">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      {/* ---------------- Case Studies ---------------- */}
      <AnimatedSection
        id="work"
        className="py-24 bg-black max-w-[1200px] mx-auto px-5 lg:px-20"
      >
        <motion.h2
          variants={itemVariants}
          className="text-4xl md:text-5xl font-bold mb-16 text-center"
        >
          Our Recent Work
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.map((study) => (
            <motion.div
              key={study.id}
              variants={itemVariants}
              whileHover={{ scale: 1.03 }}
              className="rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800
                         shadow-xl group transition-all duration-300"
            >
              <div className="overflow-hidden h-76">
                <img
                  src={study.imgSrc}
                  alt={study.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex gap-2 mb-3">
                  {study.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-semibold whitespace-nowrap bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h4 className="text-xl font-semibold mb-2 text-white">
                  {study.title}
                </h4>
                <p className="text-neutral-400 mb-4">{study.desc}</p>
                <a
                  href="#"
                  className="text-indigo-400 font-medium hover:underline flex items-center gap-1
                             group-hover:gap-2 transition-all"
                >
                  View Details <ArrowRight size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      {/* ---------------- Team ---------------- */}
      <AnimatedSection id="team" className="py-24 bg-neutral-900">
        <motion.h2
          variants={itemVariants}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          Meet Our Experts
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-[1200px] mx-auto px-5 lg:px-20">
          {teamMembers.map((member) => (
            <motion.div
              key={member.id}
              variants={itemVariants}
              className="text-center bg-neutral-800 border border-neutral-700 rounded-2xl p-8
                         group relative overflow-hidden"
            >
              <img
                src={member.imgSrc}
                alt={member.name}
                className="w-32 h-32 rounded-full mx-auto mb-5 object-cover border-4 border-neutral-700
                           group-hover:border-indigo-500 transition-all duration-300"
              />
              <h4 className="text-2xl font-semibold text-white">
                {member.name}
              </h4>
              <p className="text-indigo-400 mb-4">{member.role}</p>
              <div className="flex justify-center gap-5 text-neutral-500">
                <a
                  href={member.socials.linkedin}
                  className="hover:text-white transition"
                >
                  <Linkedin size={20} />
                </a>
                {member.socials.twitter && (
                  <a
                    href={member.socials.twitter}
                    className="hover:text-white transition"
                  >
                    <Twitter size={20} />
                  </a>
                )}
                {member.socials.github && (
                  <a
                    href={member.socials.github}
                    className="hover:text-white transition"
                  >
                    <Github size={20} />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      {/* ---------------- Contact CTA ---------------- */}
      <section
        id="contact"
        className="py-24 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-center relative overflow-hidden"
      >
        {/* Glow effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-full bg-white/10 blur-3xl opacity-50"></div>

        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            Ready to start your next project?
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-purple-100 mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            Let’s build something amazing together.
          </motion.p>
          <motion.a
            href="mailto:hello@agency.com"
            className="bg-white text-indigo-700 font-semibold px-8 py-3 rounded-full 
                       inline-flex items-center gap-2
                       hover:bg-neutral-100 transition-all duration-300
                       transform hover:scale-105 shadow-2xl"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.5,
              delay: 0.2,
              type: "spring",
              stiffness: 300,
            }}
            viewport={{ once: true }}
          >
            Contact Us <Mail size={18} />
          </motion.a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
