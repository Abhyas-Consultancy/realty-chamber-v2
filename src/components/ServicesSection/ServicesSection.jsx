import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

function ServicesSection({ fadeVariant, serviceData }) {
  const [activeService, setActiveService] = useState(null);
  const [panelKey, setPanelKey] = useState(0);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  const openPanel = (item) => {
    setActiveService(item);
    setPanelKey((k) => k + 1);
  };

  const closePanel = () => setActiveService(null);

  // Detect mobile dynamically
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <motion.section
      id="services"
      className="flex flex-col items-start sm:max-w-[550px] xl:max-w-[1000px] md:max-w-[600px] m-auto"
      variants={fadeVariant}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.2 }}
    >
      {/* Heading */}
      <div className="relative mb-12 w-full flex justify-start">
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-[Gruppo] relative z-20 px-6"
          variants={fadeVariant}
        >
          Services
        </motion.h2>
        <motion.h2
          className="absolute left-0 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-[Gruppo] z-10 pointer-events-none invertedText px-6"
          style={{ color: "#A04141", opacity: 0.5 }}
          animate={{ transform: "scaleY(-1) translateY(-1.5rem)", opacity: 0.5 }}
        >
          Services
        </motion.h2>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-3 gap-6 w-full max-w-6xl justify-items-center">
        {serviceData.map((item) => {
          const isHovered = hoveredCard === item.name;
          const isActive = activeService?.name === item.name;
          const showExpanded = isHovered || isActive;

          return (
            <div key={item.name} className="w-full">
              {/* CARD */}
              <motion.div
                className="relative p-4 flex flex-col items-center text-center cursor-pointer group w-full"
                onClick={() => openPanel(item)}
                onMouseEnter={() => setHoveredCard(item.name)}
                onMouseLeave={() => setHoveredCard(null)}
                variants={fadeVariant}
              >
                {/* DEFAULT SVG */}
                {!showExpanded && (
                  <motion.div className="w-12 h-12 flex items-center justify-center text-[#A04141]">
                    {React.cloneElement(item.svg, {
                      width: "48px",
                      height: "48px",
                      style: { width: "48px", height: "48px", display: "block" },
                    })}
                  </motion.div>
                )}

                {/* EXPANDED SVG */}
                {showExpanded && (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-24 h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 flex items-center justify-center mb-2"
                  >
                    {React.cloneElement(item.svg, {
                      width: "100%",
                      height: "100%",
                      preserveAspectRatio: "xMidYMid meet",
                    })}
                  </motion.div>
                )}

                {/* NAME & DESCRIPTION */}
                <h3 className="text-white mt-2 text-lg font-semibold font-[Gruppo]">
                  {item.name}
                </h3>
                <div className="w-40 h-[2px] bg-[#A04141] mt-2"></div>
                <p className="text-white text-sm mt-2 font-[Gruppo]">{item.desc}</p>
              </motion.div>

              {/* MOBILE INLINE PANEL */}
              {isMobile && isActive && (
                <AnimatePresence>
                  <motion.div
                    key={panelKey}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.3 }}
                    className="w-full bg-[#1a1a1a] text-white mt-4 p-4 rounded-xl shadow-lg relative flex flex-col items-start"
                  >
                    <button
                      onClick={closePanel}
                      className="absolute top-3 right-3 text-[#A04141] text-2xl font-bold hover:text-[#ff6b6b]"
                      style={{ background: "transparent", border: "none" }}
                    >
                      ×
                    </button>

                    <h1 className="text-xl text-[#A04141] font-[Gruppo] font-semibold text-start">
                      {activeService.name}
                    </h1>
                    <p className="text-white mt-2 font-[Gruppo] leading-relaxed text-start">
                      {activeService.descLong ?? activeService.desc}
                    </p>
                  </motion.div>
                </AnimatePresence>
              )}
            </div>
          );
        })}
      </div>

      {/* DESKTOP PANEL BELOW GRID */}
      {!isMobile && (
        <AnimatePresence mode="wait">
          {activeService && (
            <motion.div
              key={panelKey}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-5xl bg-[#1a1a1a] text-white mt-10 p-6 rounded-xl shadow-xl relative"
            >
              <button
                onClick={closePanel}
                className="absolute top-3 right-3 text-[#A04141] text-2xl font-bold hover:text-[#ff6b6b]"
                style={{ background: "transparent", border: "none" }}
              >
                ×
              </button>

              <div className="flex items-start gap-4">
                <div>
                  <h1 className="text-2xl text-[#A04141] font-[Gruppo] font-semibold text-start">
                    {activeService.name}
                  </h1>
                  <p className="text-white/80 mt-3 font-[Gruppo] leading-relaxed text-start">
                    {activeService.descLong ?? activeService.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </motion.section>
  );
}

export default ServicesSection;
