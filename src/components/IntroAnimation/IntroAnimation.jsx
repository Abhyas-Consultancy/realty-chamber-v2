import React, { useEffect } from "react";
import { motion } from "framer-motion";

export default function IntroAnimation({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 3000); // intro duration
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-full h-screen z-10 flex items-center justify-center"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 1, delay: 2 }} // fade out smoothly
    >
      <motion.h1
        className="text-white text-5xl font-bold"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Welcome to Realty Chambers
      </motion.h1>
    </motion.div>
  );
}
