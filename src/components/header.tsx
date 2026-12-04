"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Brand } from "./brand";
import { site } from "@/data/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function escape(event: KeyboardEvent) {
      if (open && event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    const media = window.matchMedia("(min-width: 768px)");
    function reset() {
      if (media.matches) setOpen(false);
    }
    document.addEventListener("keydown", escape);
    media.addEventListener("change", reset);
    return () => {
      document.removeEventListener("keydown", escape);
      media.removeEventListener("change", reset);
    };
  }, [open]);
  return (
    <header className={`site-header${open ? " site-header-menu-open" : ""}`}>
      <div className="page-container header-inner">
        <a href="#top" aria-label="Aorbyte home" onClick={() => setOpen(false)}>
          <Brand />
        </a>
        <nav
          className="hidden md:flex items-center gap-9"
          aria-label="Main navigation"
        >
          {site.navigation.map((link) => (
            <a className="nav-link" key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a
          className="button button-outline header-cta hidden md:inline-flex"
          href="#contact"
        >
          Let’s talk
        </a>
        <button
          ref={toggleRef}
          type="button"
          className="menu-button md:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-controls="mobile-navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="mobile-navigation md:hidden"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
          >
            <div className="page-container flex flex-col py-5">
              {[
                ...site.navigation,
                { label: "Let’s talk", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
