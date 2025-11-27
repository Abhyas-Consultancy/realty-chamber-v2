import React from 'react';
import CountUp from 'react-countup';
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useInView } from 'react-intersection-observer';

import './AchievementsSection.css';

function AchievementsSection({ fadeVariant }) {
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.3,
  });

  const itemVariant = {
    hidden: { opacity: 0, y: -20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  // ---------- SCROLL ANIMATION LOGIC ----------
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 18,
  });

  // creates vertical slide animation for each stat
  const slideDown = useTransform(smoothScroll, [0.15, 0.85], [0, 140]);
  // ---------------------------------------------

  return (
    <motion.section
      id="achievements"
      className="flex flex-col justify-center items-start px-4 sm:px-6 md:px-10 py-16 sm:py-20 relative sm:max-w-[550px] xl:max-w-[1000px] md:max-w-[600px] m-auto"
      variants={fadeVariant}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      ref={ref}
    >
      {/* Heading */}
      <div className="relative mb-12 w-full flex justify-start">
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-[Gruppo] relative z-20"
          variants={itemVariant}
        >
          Achievements
        </motion.h2>

        <motion.h2
          className="absolute left-0 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-[Gruppo] z-10 pointer-events-none"
          style={{ color: "#A04141", opacity: 0.5 }}
          variants={itemVariant}
          animate={{ transform: "scaleY(-1) translateY(-1.5rem)", opacity: 0.5 }}
        >
          Achievements
        </motion.h2>
      </div>

      {/* Stats */}
      <motion.div
        className="
          w-full flex flex-wrap sm:flex-nowrap items-center justify-center sm:justify-start
          gap-0 font-[Gruppo] max-w-[1100px] mx-auto
        "
        variants={fadeVariant}
      >
        {[
          { label: "Years of Experience", end: 10, offset: "0px" },
          { label: "Sales Volume", end: 80, offset: "20px" },
          { label: "Premium Estates Served", end: 120, offset: "40px" },
          { label: "Average Listing Duration", end: 12, offset: "60px" }
        ].map((stat, index) => (
          <motion.div
            key={index}
            className="
              flex flex-col items-center justify-center sm:justify-start
              w-full sm:w-1/2 md:w-1/4
              border-y-1 border-white sm:border-x-1 sm:border-y-0
              bg-brandRed
            "
            style={{
              height: "250px",
              paddingTop: window.innerWidth >= 640 ? stat.offset : 0
            }}
            variants={itemVariant}
          >

            {/* ---------- ONLY THIS PART MOVES ---------- */}
            <motion.div style={{ y: slideDown }}>
              <p className="headerContent text-4xl font-bold">
                {inView ? <CountUp end={stat.end} duration={2} /> : 0}+
              </p>
              <p className="textContent text-center mt-2 font-[Gruppo]">
                {stat.label}
              </p>
            </motion.div>
            {/* ------------------------------------------ */}

          </motion.div>
        ))}
      </motion.div>

    </motion.section>
  );
}

export default AchievementsSection;
