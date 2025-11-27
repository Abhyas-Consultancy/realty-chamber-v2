import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bars3Icon } from '@heroicons/react/24/outline';

import "./Navbar.css";

function IconSVG({ name }) {
  switch (name) {
    case "services":
      return (
        <svg viewBox="0 0 24 24" fill="none" width="28" height="28">
          <path
            d="M14.7 9.3l-7.4 7.4a2 2 0 01-2.8 0l-1-1a2 2 0 010-2.8L9 5.6a2 2 0 012.8 0l2.9 2.9z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path d="M21 7l-4 4" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "domains":
      return (
        <svg viewBox="0 0 24 24" fill="none" width="28" height="28">
          <path d="M12 2v20" stroke="currentColor" strokeWidth="1.6" />
          <circle
            cx="12"
            cy="12"
            r="8"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      );
    case "achievements":
      return (
        <svg viewBox="0 0 24 24" fill="none" width="28" height="28">
          <path
            d="M12 2l2.9 5.9L21 9.2l-4.6 4.5L17.8 21 12 17.8 6.2 21l1.4-7.3L3 9.2l6.1-1.3L12 2z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
      );
    case "about":
      return (
        <svg viewBox="0 0 24 24" fill="none" width="28" height="28">
          <circle
            cx="12"
            cy="12"
            r="9"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path d="M12 8v.01" stroke="currentColor" strokeWidth="1.6" />
          <path d="M11 12h1v4h1" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case "contact":
      return (
        <svg viewBox="0 0 24 24" fill="none" width="28" height="28">
          <path
            d="M21 15.46V19a2 2 0 01-2 2h-1A16 16 0 013 5v-1a2 2 0 012-2h3.54"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path d="M22 2l-5 5" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Navbar({ onNavigate = null, preset = "damped" }) {
  const icons = [
    { id: "services", label: "Services" },
    { id: "domains", label: "Domains" },
    { id: "achievements", label: "Achievements" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ];

  const [hoverIndex, setHoverIndex] = useState(null);
  const [focusedIndex, setFocusedIndex] = useState(null);
  const [tilt, setTilt] = useState({ index: null, rx: 0, ry: 0 });
  const [hoverLock, setHoverLock] = useState(false);
  const btnRefs = useRef([]);

  // NEW — mobile toggle state
  const [mobileOpen, setMobileOpen] = useState(false);

  const presets = {
    bouncy: { type: "spring", stiffness: 480, damping: 10, mass: 0.9 },
    damped: { type: "spring", stiffness: 340, damping: 18, mass: 1 },
    slow: { type: "spring", stiffness: 220, damping: 28, mass: 1.2 },
  };

  const spring = presets[preset] || presets.damped;

  useEffect(() => {
    function handleKey(e) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setFocusedIndex((v) => {
          const next = v === null ? 0 : Math.min(icons.length - 1, v + 1);
          focusButton(next);
          return next;
        });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setFocusedIndex((v) => {
          const next = v === null ? icons.length - 1 : Math.max(0, v - 1);
          focusButton(next);
          return next;
        });
      } else if (e.key === "Enter" || e.key === " ") {
        if (focusedIndex !== null) activate(icons[focusedIndex].id);
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [focusedIndex]);

  function focusButton(i) {
    const el = btnRefs.current[i];
    if (el) el.focus();
    setHoverIndex(i);
  }

  function activate(id) {
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });

    if (onNavigate) onNavigate(id);

    // NEW — close mobile menu on click
    setMobileOpen(false);
  }

  const activeIndex = hoverIndex ?? focusedIndex;

  function handleContainerMouseLeave() {
    setHoverIndex(null);
    setFocusedIndex(null);
    setTilt({ index: null, rx: 0, ry: 0 });
  }

  return (
    <>
      {/* MOBILE TOGGLE BUTTON */}
      <button
        className="buttonStyle sm:hidden fixed right-4 bottom-6 z-50 bg-[#A04141] text-white px-4 py-2 rounded-xl shadow-lg"
        onClick={() => setMobileOpen((v) => !v)}
      >
        {mobileOpen ? (
  // X Icon
  <svg width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <line x1="0" y1="0" x2="24" y2="24" stroke="white" strokeWidth="2" />
    <line x1="24" y1="0" x2="0" y2="24" stroke="white" strokeWidth="2" />
  </svg>
) : (
  // Hamburger Icon
  <svg width="20" height="20" viewBox="0 0 100 60" xmlns="http://www.w3.org/2000/svg">
    <line x1="0" y1="10" x2="100" y2="10" stroke="white" strokeWidth="4" />
    <line x1="0" y1="30" x2="100" y2="30" stroke="white" strokeWidth="4" />
    <line x1="0" y1="50" x2="100" y2="50" stroke="white" strokeWidth="4" />
  </svg>
)}
      </button>

      {/* NAVBAR (hidden on small screens unless opened) */}
      <AnimatePresence>
        {(mobileOpen || window.innerWidth >= 640) && (
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.25 }}
            className="fixed right-6 top-1/2 -translate-y-1/2 z-50 pointer-events-auto select-none sm:block"
          >
            <div
              onMouseLeave={handleContainerMouseLeave}
              className="flex flex-col items-center gap-3 p-3 bg-black/90 backdrop-blur rounded-3xl shadow-2xl border border-white/6"
            >
              {icons.map((item, index) => {
                const distanceSigned =
                  activeIndex === null ? 0 : index - activeIndex;
                const abs = Math.abs(distanceSigned);

                const baseScale =
                  activeIndex === null
                    ? 1
                    : abs === 0
                    ? 1.8
                    : abs === 1
                    ? 1.32
                    : 1.06;

                const baseX =
                  activeIndex === null
                    ? 0
                    : abs === 0
                    ? -30
                    : abs === 1
                    ? -16
                    : abs === 2
                    ? -6
                    : 0;

                const lift =
                  activeIndex === null
                    ? 0
                    : Math.sin(distanceSigned * 0.6) * -6;

                const rotateX = tilt.index === index ? tilt.rx : 0;
                const rotateY = tilt.index === index ? tilt.ry : 0;

                return (
                  <div key={item.id} className="relative flex items-center">
                    <motion.button
                      ref={(el) => (btnRefs.current[index] = el)}
                      onFocus={() => {
                        setFocusedIndex(index);
                        setHoverIndex(index);
                      }}
                      onBlur={() => {
                        setFocusedIndex((v) => (v === index ? null : v));
                        setHoverIndex((v) => (v === index ? null : v));
                        setTilt({ index: null, rx: 0, ry: 0 });
                      }}
                      onMouseEnter={() => {
                        if (!hoverLock) setHoverIndex(index);
                      }}
                      onMouseLeave={() => {
                        if (!hoverLock) setHoverIndex(null);
                        setTilt({ index: null, rx: 0, ry: 0 });
                      }}
                      onMouseMove={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const x = (e.clientX - rect.left) / rect.width - 0.5;
                        const y = (e.clientY - rect.top) / rect.height - 0.5;
                        setTilt({
                          index,
                          rx: (-y * 12) | 0,
                          ry: (x * 12) | 0,
                        });
                      }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        activate(item.id);
                        setHoverIndex(null);
                        setFocusedIndex(null);
                        setTilt({ index: null, rx: 0, ry: 0 });
                        setHoverLock(true);
                        setTimeout(() => setHoverLock(false), 120);
                      }}
                      animate={{
                        scale: baseScale,
                        x: baseX,
                        y: lift,
                        rotateX,
                        rotateY,
                        transition: {
                          ...spring,
                          delay:
                            activeIndex === null
                              ? 0
                              : Math.abs(distanceSigned) * 0.03,
                        },
                      }}
                      className="buttonStyle w-14 h-14 flex items-center justify-center rounded-2xl group text-white shadow-2xl relative outline-none focus:outline-none"
                      aria-label={item.label}
                      title={item.label}
                    >
                      <span className="pointer-events-none block w-7 h-7 text-white">
                        <IconSVG name={item.id} />
                      </span>

                      <div
                        aria-hidden
                        className="absolute left-1/2 -bottom-3 h-6 w-12 rounded-xl opacity-20"
                        style={{
                          transform: "translateX(-50%) scaleY(-1)",
                          background:
                            "linear-gradient(180deg, rgba(255,255,255,0.18), rgba(255,255,255,0.01))",
                          filter: "blur(6px)",
                        }}
                      />
                    </motion.button>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
