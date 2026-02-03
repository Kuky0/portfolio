"use client";

import { motion } from "framer-motion";
import { Download, MapPin, Sparkle } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="badge"
        >
          <span className="dot" />
          Available for freelance work
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="h1"
        >
          Hi, I&apos;m <span style={{ color: "var(--text)" }}>John</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.14 }}
          className="role"
        >
          Frontend Developer
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="p"
        >
          I build clean, fast, user-centered web experiences with thoughtful design,
          animations, and solid engineering. This portfolio highlights my professional work
          and a bit of my personal side too.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.26 }}
          className="metaRow"
        >
          <span className="metaPill">
            <MapPin size={16} /> Based in USA
          </span>
          <span className="metaPill">
            <Sparkle size={16} /> Available now
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.32 }}
          className="ctaRow"
        >
          <a className="btn btnPrimary" href="#contact">
            Hire Me
          </a>
          <a className="btn" href="/resume.pdf" target="_blank" rel="noreferrer">
            <Download size={16} />
            Download CV
          </a>
        </motion.div>

        <hr className="hr" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.18 }}
        className="avatarCard"
      >
        {/* Put your image in /public/hero.png */}
        <img src="/sl.jpg" alt="Hero illustration" />
      </motion.div>
    </section>
  );
}
