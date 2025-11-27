import React, { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";

// Force scroll to top on reload
if (typeof window !== "undefined") {
  window.onbeforeunload = function () {
    window.scrollTo(0, 0);
  };
}

export default function Banner({ bgImageUrl, bgControls, textControls }) {
  const introZoom = useAnimation();
  const [introDone, setIntroDone] = useState(false);
  const [textMoveDone, setTextMoveDone] = useState(false);

  const realty = "Realty".split("");
  const chambers = "Chambers".split("");

  useEffect(() => {
    // Disable scroll during intro
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Intro zoom animation
    introZoom
      .start({
        scale: [0.35, 1.2],
        opacity: [0.25, 0.75],
        transition: { duration: 5, ease: [0.2, 0.2, 0.2, 0.2] },
      })
      .then(() => {
        setIntroDone(true);
        document.body.style.overflow = originalOverflow;

        // Start continuous gentle zoom after intro
        bgControls.set({ scale: 1.2, opacity: 0.75 });
        bgControls.start({
          scale: [1.2, 1.25],
          transition: {
            duration: 20,
            ease: "linear",
            repeat: Infinity,
            repeatType: "mirror",
          },
        });

        // After a short delay, move the text to top-left
        setTimeout(() => setTextMoveDone(true), 500); // half-second delay at center
      });

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  const letterAnimation = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.08, duration: 5 },
    }),
  };

  return (
    <>
      {/* Background */}
      <motion.div
        className="fixed top-0 left-0 w-full h-screen bg-cover bg-bottom pointer-events-none z-0 opacity-75"
        style={{ backgroundImage: `url(${bgImageUrl})` }}
        initial={{ scale: 0.35, opacity: 0.25 }}
        animate={introDone ? bgControls : introZoom}
      />

      {/* Realty Chambers Title */}
      <motion.div
        className="absolute z-30 font-[Gruppo] text-brandWhite select-none text-3xl sm:text-4xl md:text-7xl font-bold flex flex-col"
        initial={{
          top: "50%",
          left: "50%",
          x: "-50%",
          y: "-50%",
        }}
        animate={
          textMoveDone
            ? {
                top: "2rem", // move to top-left
                left: "2rem",
                x: "0",
                y: "0",
                transition: { duration: 1.2, ease: "easeInOut" },
              }
            : {}
        }
      >
        <div className="flex">
          {realty.map((char, i) => (
            <motion.span
              key={i}
              custom={i}
              variants={letterAnimation}
              initial="hidden"
              animate="visible"
            >
              {char}
            </motion.span>
          ))}
        </div>
        <div className="flex">
          {chambers.map((char, i) => (
            <motion.span
              key={i + realty.length}
              custom={i + realty.length}
              variants={letterAnimation}
              initial="hidden"
              animate="visible"
            >
              {char}
            </motion.span>
          ))}
        </div>
      </motion.div>

      {/* Center Button + Tagline */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 sm:px-0 z-30 flex flex-col items-start sm:max-w-[550px] xl:max-w-[1000px] md:max-w-[600px] m-auto"
        animate={textControls}
        initial={{ opacity: 0 }}
      >
        <motion.h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-brandWhite font-[Gruppo] text-left">
          We provide space that feels like a home.
        </motion.h1>
        <motion.button
          className="mt-4 px-6 py-2 text-white text-lg rounded-full font-semibold shadow-lg transition-colors duration-300"
          style={{ backgroundColor: "#A04141", border: "none" }}
          whileHover={{ scale: 1.05, backgroundColor: "#000", color: "#fff" }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          onClick={() => {
            document.getElementById("contact")?.scrollIntoView({
              behavior: "smooth",
            });
          }}
        >
          Send us a Message
        </motion.button>
      </motion.div>
    </>
  );
}
