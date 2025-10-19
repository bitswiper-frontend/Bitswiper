import React, { useRef, useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button, IconButton } from "@mui/material";
import { FaArrowDown } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { PRODUCT_LIST } from "../Shop/productsData"; // ✅ your data file path

export default function BeerHero() {
  const navigate = useNavigate();
  const [idx, setIdx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);
  const lockRef = useRef(false);
  const touchStartX = useRef(null);

  const count = PRODUCT_LIST.length;

  const goTo = useCallback(
    (i) => setIdx(((i % count) + count) % count),
    [count]
  );

  const prev = useCallback(() => goTo(idx - 1), [goTo, idx]);
  const next = useCallback(() => goTo(idx + 1), [goTo, idx]);

  // wheel scroll
  useEffect(() => {
    function onWheel(e) {
      if (lockRef.current) return;
      const v = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (v > 20) {
        lockRef.current = true;
        next();
        setTimeout(() => (lockRef.current = false), 300);
      } else if (v < -20) {
        lockRef.current = true;
        prev();
        setTimeout(() => (lockRef.current = false), 300);
      }
    }
    const el = containerRef.current;
    el?.addEventListener("wheel", onWheel, { passive: true });
    return () => el?.removeEventListener("wheel", onWheel);
  }, [next, prev]);

  // keyboard navigation
  useEffect(() => {
    function onKey(e) {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  // touch handlers
  const onTouchStart = (e) => {
    touchStartX.current = e.touches?.[0]?.clientX ?? null;
  };
  const onTouchMove = () => setIsDragging(true);
  const onTouchEnd = (e) => {
    const endX = e.changedTouches?.[0]?.clientX ?? null;
    if (touchStartX.current != null && endX != null) {
      const diff = endX - touchStartX.current;
      if (Math.abs(diff) > 40) {
        if (diff < 0) next();
        else prev();
      }
    }
    touchStartX.current = null;
    setTimeout(() => setIsDragging(false), 80);
  };

  // spacing by device width
  const getSpacing = () => {
    const w = window.innerWidth;
    if (w < 640) return 52;
    if (w < 1024) return 40;
    return 30;
  };

  // circular offset helper
  const circularOffset = (i, idx, n) => {
    let diff = i - idx;
    if (Math.abs(diff) > n / 2) diff = diff - Math.sign(diff) * n;
    return diff;
  };

  // animation variant
  const imgVariant = (off, isCenter) => ({
    initial: {
      x: `${off * getSpacing()}vw`,
      opacity: 0,
      scale: isCenter ? 0.95 : 0.85,
    },
    animate: {
      x: `${off * getSpacing()}vw`,
      opacity: 1,
      scale: isCenter ? 1 : 0.9,
    },
    exit: { opacity: 0, scale: 0.8 },
  });

  // scroll to next section
  const scrollToNextSection = () => {
    const nextSection = document.querySelector("#explore"); // your 2nd section ID
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero-stage"
      ref={containerRef}
      className="relative w-screen min-h-screen lg:h-screen overflow-hidden bg-gradient-to-br from-[#0b3f21] via-[#0f6a3a] to-[#0b3f21] text-white"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {/* background large text */}
      <div
        aria-hidden
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
      >
        <div className="text-[11vw] lg:text-[8.5vw] font-extrabold leading-none opacity-20 text-white/80 text-center tracking-tight">
          <div>FOR</div>
          <div>LOVE</div>
          <div>OF BEER</div>
        </div>
      </div>

      {/* stage */}
      <div className="relative w-full h-[75vh] lg:h-[82vh] flex items-center justify-center">
        <div className="relative w-full max-w-[1400px] h-full flex items-center justify-center overflow-visible px-4">
          <AnimatePresence initial={false}>
            {PRODUCT_LIST.map((p, i) => {
              const off = circularOffset(i, idx, count);
              const isCenter = off === 0;
              const imgHeightClass = isCenter
                ? "h-[52vh] sm:h-[56vh] md:h-[60vh] lg:h-[66vh]"
                : "h-[34vh] sm:h-[36vh] md:h-[40vh] lg:h-[50vh]";
              return (
                <motion.img
                  key={p.id}
                  src={p.hero}
                  alt={p.name}
                  onClick={() => !isDragging && goTo(i)}
                  draggable={false}
                  className={`absolute top-1/2 -translate-y-1/2 object-contain cursor-pointer select-none transition-shadow ${imgHeightClass}`}
                  style={{
                    transform: `translateX(${off * getSpacing()}vw) translateY(-50%)`,
                    zIndex: 100 - Math.abs(off),
                    borderRadius: 16,
                  }}
                  {...imgVariant(off, isCenter)}
                  transition={{ type: "spring", stiffness: 140, damping: 22 }}
                />
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* CTA + Scroll Down */}
      <div className="absolute bottom-8 left-0 right-0 flex flex-col items-center justify-center z-50 gap-4">
        <Button
          onClick={() => navigate(PRODUCT_LIST[idx].url)}
          variant="contained"
          sx={{
            backgroundColor: "#ffffff",
            color: "#0D542B",
            borderRadius: 999,
            px: 3,
            py: 1.25,
            textTransform: "none",
            fontWeight: 600,
            "&:hover": { backgroundColor: "#f4f4f4" },
          }}
        >
          More info
        </Button>

        {/* Scroll down arrow */}
        <IconButton onClick={scrollToNextSection}>
          <FaArrowDown className="text-white text-2xl animate-bounce" />
        </IconButton>
      </div>
    </section>
  );
}
