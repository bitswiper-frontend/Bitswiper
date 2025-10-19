// IngredientsScroller.jsx
import React, { useRef, useState, useEffect } from "react";
import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";

/**
 * IngredientsScroller with animated left & right arrows.
 * Props:
 *  - items: [{ title, description, image? }]
 *  - itemWidth: number (px)
 */
export default function IngredientsScroller({ items = [], itemWidth = 160 }) {
  const scrollerRef = useRef(null);

  // drag state stored in refs to avoid re-renders during mousemove
  const isDownRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  // update arrow visibility
  const updateScrollState = () => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 5);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 5);
  };

  useEffect(() => {
    updateScrollState();
    const el = scrollerRef.current;
    if (!el) return;
    const onScroll = () => updateScrollState();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [items]);

  // drag handlers
  const handleMouseDown = (e) => {
    const el = scrollerRef.current;
    if (!el) return;
    isDownRef.current = true;
    startXRef.current = e.pageX - el.offsetLeft;
    scrollLeftRef.current = el.scrollLeft;
    document.body.style.userSelect = "none";
  };

  const handleMouseMove = (e) => {
    if (!isDownRef.current) return;
    const el = scrollerRef.current;
    if (!el) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - startXRef.current) * 1.05; // adjust multiplier to taste
    el.scrollLeft = scrollLeftRef.current - walk;
  };

  const handleMouseUpLeave = () => {
    isDownRef.current = false;
    document.body.style.userSelect = "";
  };

  // touch handlers (basic)
  const handleTouchStart = (e) => {
    const touch = e.touches[0];
    const el = scrollerRef.current;
    if (!el) return;
    startXRef.current = touch.pageX - el.offsetLeft;
    scrollLeftRef.current = el.scrollLeft;
  };

  const handleTouchMove = (e) => {
    const touch = e.touches[0];
    const el = scrollerRef.current;
    if (!el) return;
    const x = touch.pageX - el.offsetLeft;
    const walk = (x - startXRef.current) * 1.05;
    el.scrollLeft = scrollLeftRef.current - walk;
  };

  // Arrow clicks: scroll by approximate "page" of visible items
  const scrollByDelta = (dir = "right") => {
    const el = scrollerRef.current;
    if (!el) return;
    const visibleCount = Math.max(1, Math.floor(el.clientWidth / itemWidth));
    const delta = visibleCount * itemWidth;
    const maxScrollLeft = el.scrollWidth - el.clientWidth;
    const target =
      dir === "right" ? Math.min(el.scrollLeft + delta, maxScrollLeft) : Math.max(el.scrollLeft - delta, 0);
    el.scrollTo({ left: target, behavior: "smooth" });
  };

  return (
    <div className="relative mt-4">
      {/* Scroller */}
      <div
        ref={scrollerRef}
        className="scrollbar-hidden draggable flex gap-4 px-2 py-3"
        style={{
          overflowX: "auto",
          overflowY: "hidden",
          WebkitOverflowScrolling: "touch",
          scrollBehavior: "smooth",
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpLeave}
        onMouseLeave={handleMouseUpLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUpLeave}
      >
        {items.map((ing, i) => {
          const imgSrc = ing.image || ing.Image || ing.img || null;
          return (
            <div
              key={i}
              className="flex-shrink-0 flex flex-col items-center text-center bg-white/5 hover:bg-white/10 transition-all duration-200 rounded-2xl p-3"
              style={{ minWidth: itemWidth, maxWidth: itemWidth }}
            >
              {imgSrc && (
                <div className="w-34 h-20 mb-2 flex items-center justify-center">
                  <img src={imgSrc} alt={ing.title || `ingredient-${i}`} className="w-34 h-24 object-contain" />
                </div>
              )}
              <div className="font-semibold text-white text-sm mb-1">{ing.title}</div>
              <div className="text-white/80 text-xs leading-snug text-justify">{ing.description}</div>
            </div>
          );
        })}
      </div>

      {/* Left Arrow */}
      {canScrollLeft && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, x: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-20 cursor-pointer"
          onClick={() => scrollByDelta("left")}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: "999px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <FaArrowLeft className="text-white" style={{ fontSize: 16 }} />
          </div>
        </motion.div>
      )}

      {/* Right Arrow */}
      {canScrollRight && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, x: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-20 cursor-pointer"
          onClick={() => scrollByDelta("right")}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: "999px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <FaArrowRight className="text-white" style={{ fontSize: 16 }} />
          </div>
        </motion.div>
      )}
    </div>
  );
}

IngredientsScroller.propTypes = {
  items: PropTypes.array,
  itemWidth: PropTypes.number,
};
