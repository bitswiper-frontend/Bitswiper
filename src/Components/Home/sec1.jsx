import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowDown, FaArrowLeft, FaArrowRight } from "react-icons/fa";

import BgVideoDesktop from "../../Images/videos/home.mp4";
import BgVideoMobile from "../../Images/videos/mobile.mp4";

export default function HomeBanner() {
  const [isMobile, setIsMobile] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const headings = [
    "Cheers to great moments — discover craft beers near you.",
    "Explore exclusive seasonal brews and pub events.",
    "Find your perfect pint — crafted with passion.",
    "Join the craft revolution — taste the difference.",
  ];

  // ✅ Detect mobile screen
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const set = () => setIsMobile(mq.matches);
    set();
    mq.addEventListener?.("change", set);
    return () => mq.removeEventListener?.("change", set);
  }, []);

  // ✅ Scroll to next section
  const scrollToNextSection = () => {
    const nextSection = document.getElementById("hero-stage");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    } else {
      console.warn("⚠️ Element with id='hero-stage' not found!");
    }
  };

  // Heading controls
  const nextHeading = () => setCurrentIndex((prev) => (prev + 1) % headings.length);
  const prevHeading = () => setCurrentIndex((prev) => (prev === 0 ? headings.length - 1 : prev - 1));

  return (
    <header className="relative w-screen h-screen min-h-[640px] sm:min-h-[560px] md:min-h-[680px] overflow-hidden">
      {/* Background Video */}
      <video
        key={isMobile ? "mobile" : "desktop"}
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src={isMobile ? BgVideoMobile || BgVideoDesktop : BgVideoDesktop} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/50 pointer-events-none" />
      <div className="absolute inset-0 bg-[rgba(255,255,255,0.02)] mix-blend-overlay pointer-events-none" />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 sm:px-6 lg:px-20">
        {/* Animated Heading */}
        <div className="relative w-full flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={currentIndex}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.6 }}
              className="text-white font-bold text-center mt-40
                   text-[clamp(22px,6vw,20px)] sm:text-[clamp(16px,3vw,32px)] md:text-[clamp(16px,2.5vw,26px)]
                   leading-tight px-2 drop-shadow-xl min-h-[70px] sm:min-h-[90px]"
            >
              {headings[currentIndex]}
            </motion.p>
          </AnimatePresence>
        </div>


        {/* Arrows (desktop only) */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden md:flex">
          <motion.span
            onClick={prevHeading}
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.1 }}
            className="bg-white/10 hover:bg-white/20 w-12 h-12 rounded-full flex items-center justify-center cursor-pointer"
          >
            <FaArrowLeft className="text-white text-xl" />
          </motion.span>
        </div>

        <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden md:flex">
          <motion.span
            onClick={nextHeading}
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.1 }}
            className="bg-white/10 hover:bg-white/20 w-12 h-12 rounded-full flex items-center justify-center cursor-pointer"
          >
            <FaArrowRight className="text-white text-xl" />
          </motion.span>
        </div>

        {/* Buttons — old gradient pulse style restored */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.24 }}
          className="mt-8 flex flex-col sm:flex-row gap-4 items-center justify-center"
        >
          {/* Explore Beers */}
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="relative inline-flex items-center justify-center px-8 py-3 rounded-full shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 overflow-hidden"
            href="/about"
            aria-label="Explore Beers"
          >
            <motion.span
              initial={{ opacity: 0.95 }}
              animate={{ opacity: [0.95, 1, 0.95] }}
              transition={{ repeat: Infinity, duration: 2.6, ease: "easeInOut" }}
              className="absolute inset-0 rounded-full"
              style={{
                background: "linear-gradient(90deg,#fff 0%, #ffe17b 100%)",
                filter: "saturate(1.05)",
              }}
            />
            <span className="relative text-[#06331f] font-bold">Explore Beers</span>
          </motion.a>

          {/* Shop Beers */}
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="relative inline-flex items-center justify-center px-8 py-3 rounded-full shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 overflow-hidden"
            href="/shop"
            aria-label="Shop Beers"
          >
            <motion.span
              initial={{ opacity: 0.95 }}
              animate={{ opacity: [0.95, 1, 0.95] }}
              transition={{ repeat: Infinity, duration: 2.6, ease: "easeInOut" }}
              className="absolute inset-0 rounded-full"
              style={{
                background: "linear-gradient(90deg,#fff 0%, #ffe17b 100%)",
                filter: "saturate(1.05)",
              }}
            />
            <span className="relative text-[#06331f] font-bold">Shop Beers</span>
          </motion.a>
        </motion.div>

        {/* Down Arrow — scrolls now */}
        <motion.span
          onClick={scrollToNextSection}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute left-1/2 -translate-x-1/2 bottom-8 bg-white/10 hover:bg-white/20 w-12 h-12 rounded-full flex items-center justify-center cursor-pointer"
        >
          <FaArrowDown className="text-white text-xl" />
        </motion.span>
      </div>
    </header>
  );
}
