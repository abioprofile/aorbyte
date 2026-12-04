"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Fingerprint,
  GraduationCap,
  ScanLine,
  WalletCards,
  Radio,
} from "lucide-react";
import { NfcCard } from "./brand";

export function Hero() {
  const reduced = useReducedMotion();
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="page-container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow text-lime">
            BUILT IN AFRICA. CONNECTING WHAT’S NEXT.
          </p>
          <h1 id="hero-heading">
            One tap.
            <br />A connected
            <br />
            <span>Africa.</span>
          </h1>
          <p className="hero-description">
            Identity, access and payments. Connected through one powerful NFC
            ecosystem.
          </p>
          <div className="hero-actions">
            <a href="#ecosystem" className="button button-lime">
              Explore the ecosystem
            </a>
            <a href="#vision" className="text-link">
              Discover our vision
            </a>
          </div>
          <div className="hero-origin">
            <span className="origin-lines" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span>Designed for our world. Built for what’s next.</span>
          </div>
        </div>
        <div
          className="hero-art"
          role="img"
          aria-label="Apcard concept: a graphite NFC card and a lime card, connected by orbital lines"
        >
          <div className="art-grid" />
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="card-shadow" />
          <motion.div
            className="hero-back-card"
            animate={reduced ? undefined : { y: [0, -12, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          >
            <NfcCard variant="lime" />
          </motion.div>
          <motion.div
            className="hero-front-card"
            animate={reduced ? undefined : { y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <NfcCard />
          </motion.div>
          <div className="tap-badge">
            <Radio size={18} />
            <span>Physical meets digital</span>
          </div>
          <span className="art-caption">APCARD / PRODUCT CONCEPT</span>
        </div>
      </div>
      <div className="capability-bar">
        <div className="page-container capability-grid">
          {[
            { Icon: Fingerprint, text: "Digital identity" },
            { Icon: ScanLine, text: "Smart access" },
            { Icon: GraduationCap, text: "Attendance" },
            { Icon: WalletCards, text: "Payments" },
          ].map(({ Icon, text }) => (
            <div key={text}>
              <Icon size={19} strokeWidth={1.4} />
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
