import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";

import AgriculturalImg from "../../assets/images/Service Agricultural.jpeg"
import CommercialImg from "../../assets/images/Service Commercial.jpeg";
import ResidentialImg from "../../assets/images/Service Residential.jpeg";
import IndustrialImg from "../../assets/images/Service Industrial.jpeg";

const images = [
  {
    title: "Agricultural",
    desc: "Explore fertile farmlands, plantations, and large plots perfect for agro-projects, farmhouses, or investment purposes. We conduct thorough soil assessments and legal checks to ensure smooth transactions.",
    src: AgriculturalImg,
  },
  {
    title: "Commercial",
    desc: "From office spaces and retail outlets to warehouses and showrooms, our commercial property portfolio in India and Dubai offers high-growth opportunities.",
    src: CommercialImg,
  },
  {
    title: "Residential",
    desc: "Find your dream home or a lucrative investment. We list apartments, villas, and gated communities with complete verification for peace of mind.",
    src: ResidentialImg,
  },
  {
    title: "Industrial",
    desc: "Industrial lands, factories, and warehouses – we help businesses expand or invest in strategic locations with all legal and compliance requirements handled.",
    src: IndustrialImg,
  },
];

export default function ImageMarquee({ fadeVariant }) {
  const scrollerRef = useRef(null);

  const [centerIndex, setCenterIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeData, setActiveData] = useState(null);

  const slideLeft = () => {
    setCenterIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const slideRight = () => {
    setCenterIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const openModal = (item) => {
    setActiveData(item);
    setModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);

  return (
    <motion.div
      id="domains"
      variants={fadeVariant}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.3 }}
      className="px-4 sm:px-6 md:px-10 py-16 relative sm:max-w-[550px] xl:max-w-[1000px] md:max-w-[600px] m-auto overflow-hidden h-[500px] bg-black"
    >
      {/* ---------------------- HEADING ---------------------- */}
      <div className="relative w-full mb-12 flex justify-start">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white font-[Gruppo] relative z-20">
          Domains
        </h2>
        <h2
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#A04141] font-[Gruppo] absolute left-0 z-10"
          style={{ transform: "scaleY(-1)", opacity: 0.5, top: "1.5rem" }}
        >
          Domains
        </h2>
      </div>

      {/* ARROWS */}
      <button
        onClick={slideLeft}
        className="absolute left-2 top-1/2 -translate-y-1/2 text-[#A04141] text-3xl z-30 bg-black/40 p-3 rounded-full hover:bg-black"
      >
        ‹
      </button>

      <button
        onClick={slideRight}
        className="absolute right-2 top-1/2 -translate-y-1/2 text-[#A04141] text-3xl z-30 bg-black/40 p-3 rounded-full hover:bg-black"
      >
        ›
      </button>

      {/* IMAGE TRACK */}
      <div
        className="relative flex items-center justify-center h-[350px] overflow-hidden"
        ref={scrollerRef}
      >
        <div
          className="flex transition-transform duration-700 ease-out gap-8"
          style={{
            // TranslateX updated for peek effect
            transform: `translateX(calc(40% - ${centerIndex * (240 + 32)}px))`,
          }}
        >
          {images.map((item, idx) => {
            const isCenter = idx === centerIndex;
            const isLeftPeek = idx === (centerIndex + 1) % images.length;
            const isRightPeek = idx === (centerIndex + images.length - 1) % images.length;

            return (
              <div
                key={idx}
                onClick={() => (isCenter ? openModal(item) : setCenterIndex(idx))}
                className={`
                  relative flex-shrink-0 w-[240px] h-[320px] rounded-2xl overflow-hidden cursor-pointer
                  transition-all duration-700
                  ${isCenter ? "scale-110 opacity-100 z-20"
                    : isLeftPeek || isRightPeek ? "scale-95 opacity-70 z-10"
                    : "scale-90 opacity-40 z-0"}
                `}
              >
                <img src={item.src} className="w-full h-full object-cover" />
              </div>
            );
          })}
        </div>

        {/* CENTER IMAGE TEXT POPUP */}
        <div className="absolute bottom-0 sm:bottom-5 w-full flex justify-center">
          <div
            key={centerIndex}
            className="
              bg-black/50 backdrop-blur-md p-4 rounded-xl text-center text-white font-[Gruppo]
              w-[80%] max-w-md animate-slideUp
            "
          >
            <h3 className="text-2xl sm:text-4xl font-bold">{images[centerIndex].title}</h3>
            {/* <p className="text-sm mt-1 opacity-80">{images[centerIndex].desc}</p> */}
          </div>
        </div>
      </div>

      {/* MODAL */}
      {modalOpen && activeData && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn p-4">
          <div className="relative bg-white text-black p-6 rounded-2xl max-w-md w-full shadow-xl animate-scaleIn">
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 text-black text-xl font-bold hover:text-[#A04141]"
            >
              ✕
            </button>

            <img
              src={activeData.src}
              alt={activeData.title}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />

            <h2 className="text-2xl sm:text-4xl font-bold text-[#A04141] text-start font-[Gruppo]">
              {activeData.title}
            </h2>
            <p className="mt-3 text-gray-700 text-start font-[Gruppo]">
              {activeData.desc}
            </p>
          </div>
        </div>
      )}

      {/* ANIMATIONS */}
      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slideUp {
          animation: slideUp 0.6s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }

        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-scaleIn {
          animation: scaleIn 0.25s ease-out;
        }
      `}</style>
    </motion.div>
  );
}
