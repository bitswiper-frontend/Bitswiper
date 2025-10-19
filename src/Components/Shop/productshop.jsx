// ProductDetailPage.jsx
import React, { useMemo, useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import {
  Button,
  Divider,
  Rating,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Tabs,
  Tab,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Link} from "react-router-dom";

import IngredientsScroller from "./IngredientsScroller";
import "./shop.css";
import { PRODUCTS, SLUGS } from "./productsData";
import Bgbanner from "../../Images/banner/shopbanner.jpeg";
import glass from "../../Images/products/glass.png";
import logo from "../../Images/banner/logo.svg";



/* ------------------ HELPERS ------------------ */
function SectionTitle({ children }) {
  return (
    <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white mb-3">
      {children}
    </h2>
  );
}

/* ------------------ GALLERY ------------------ */
function Gallery({ hero }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 140, damping: 18 }}
      className="aspect-square overflow-hidden rounded-3xl backdrop-blur flex items-center justify-cente"
    >
      <img src={hero} alt="Product" className="object-center w-full h-full " />
    </motion.div>
  );
}

/* ------------------ Video Banner ------------------ */
function VideoBanner() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const tx = useTransform(mx, (v) => `${v * 0.02}%`);
  const ty = useTransform(my, (v) => `${v * 0.02}%`);

  function handleMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    mx.set(e.clientX - cx);
    my.set(e.clientY - cy);
  }
  function handleLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative w-full h-[52vh] sm:h-[60vh] lg:h-[64vh] overflow-hidden"
      style={{
        backgroundImage: `url(${Bgbanner})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.45)",
          backgroundPositionX: tx,
          backgroundPositionY: ty,
        }}
      />
     <div className="relative z-10 flex flex-col items-center justify-center text-center h-full px-4">
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    className="flex items-center justify-center"
  >
    {/* Replace the src below with your actual SVG logo path */}
    <img
      src= {logo}  // ✅ your SVG logo path here
      alt="Beer Logo"
      className="w-[180px] sm:w-[220px] md:w-[260px] lg:w-[300px] object-contain"
    />
  </motion.div>
</div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        onClick={() => document.getElementById("purchase-block")?.scrollIntoView({ behavior: "smooth" })}
        className="absolute left-1/2 -translate-x-1/2 bottom-6 z-10 inline-flex items-center justify-center w-12 h-12 rounded-full border border-white/40 bg-white hover:bg-white/90 transition cursor-pointer"
      >
        <ExpandMoreIcon className="text-[#0b3f21]" />
      </motion.button>
    </motion.div>
  );
}

/* ------------------ RelatedProducts (inline) ------------------ */
function RelatedProducts({ productsMap, activeSlug, onSelect }) {
  const containerRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const progress = Math.max(0, Math.min(1, 1 - rect.top / window.innerHeight));
        if (leftRef.current) leftRef.current.style.transform = `translateY(${progress * -18}px)`;
        if (rightRef.current) rightRef.current.style.transform = `translateY(${progress * 18}px)`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const related = Object.values(productsMap).filter((p) => p.slug !== activeSlug).slice(0, 4);
  const left = related[0] || null;
  const right = related[1] || null;

  return (
    <section ref={containerRef} className="relative my-1">
      <div className="mx-auto max-w-full px-4 md:px-2">
        <div className="relative overflow-hidden rounded-3xl">
          {/* Side images for large screens */}
          <div className="hidden lg:block pointer-events-none">
            {left && (
              <motion.div ref={leftRef} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}
                className="absolute left-0 top-0 h-full w-1/3 overflow-hidden flex items-center justify-center">
                <img src={glass} alt={left.name} className="h-full object-cover" style={{ width: "auto", minWidth: "100%" }} />
              </motion.div>
            )}
            {right && (
              <motion.div ref={rightRef} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.05 }}
                className="absolute right-0 top-0 h-full w-1/3 overflow-hidden flex items-center justify-center">
                <img src={glass} alt={right.name} className="h-full object-cover" style={{ width: "auto", minWidth: "100%" }} />
              </motion.div>
            )}
          </div>

          {/* Center content */}
          <div className="relative z-10 px-6 py-24 md:py-28 lg:py-46">
            <div className="mx-auto max-w-3xl text-center">
              <motion.h3 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
                className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                Discover More From Our Brewmasters
              </motion.h3>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-4 text-white/85 max-w-2xl mx-auto">
                taste the story behind every bottle.
              </motion.p>

              <div className="mt-8 flex flex-wrap justify-center gap-4">
                {related.map((p) => (
                  <button key={p.slug}
                    onClick={() => onSelect(p.slug)}
                    className="group relative w-44 md:w-52 lg:w-48 bg-white/6 hover:bg-white/12 rounded-xl py-3 px-3 flex flex-col items-center transition"
                    aria-label={`View ${p.name}`}>
                    <div className="w-28 h-28 flex items-center justify-center">
                      <img src={p.hero} alt={p.name} className="max-w-full max-h-full object-contain" />
                    </div>
                    <div className="mt-3 text-white font-semibold text-sm text-center">{p.name}</div>
                    <div className="text-white/70 text-xs text-center mt-1">{p.style}</div>
                    <motion.div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-amber-400 text-[#08281b] flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                      initial={{ scale: 0.9 }} whileHover={{ scale: 1.05 }}>→</motion.div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile grid */}
        <div className="lg:hidden mt-6">
          <div className="grid grid-cols-2 gap-4">
            {related.map((p) => (
              <div key={p.slug} onClick={() => onSelect(p.slug)} className="bg-white/6 rounded-xl p-3 cursor-pointer">
                <img src={p.hero} alt={p.name} className="w-full h-36 object-contain" />
                <div className="mt-2 font-semibold text-white">{p.name}</div>
                <div className="text-xs text-white/70">{p.style}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------ MAIN PAGE ------------------ */
export default function ProductDetailPage() {
  const [activeSlug, setActiveSlug] = useState(SLUGS[0]);
  const product = PRODUCTS[activeSlug];
  const [tab, setTab] = useState(0);


  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // breadcrumbs
  const breadcrumbs = useMemo(() => [
    { label: "Home", path: "/home" },
    { label: "About Us", path: "/about" },
    { label: product.name, path: null } // current page (no link)
  ], [product.name]);

  // on selecting related product: change and scroll to product block
  const onSelectRelated = (slug) => {
    setActiveSlug(slug);
    setTimeout(() => {
      document.getElementById("purchase-block")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
  };

  return (
    <section className="min-h-screen w-screen overflow-x-hidden bg-gradient-to-br from-[#0b3f21] via-[#0f6a3a] to-[#0b3f21] text-white">
      <VideoBanner />

      <div className="mt-4 w-full bg-[#006B47] border-y-2 border-dashed border-white/60 rounded-[12px]">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-3">
        <nav className="flex flex-wrap items-center text-lg text-white/90 space-x-2">
          {breadcrumbs.map((b, i) => (
            <React.Fragment key={b.label}>
              {b.path ? (
                <Link
                  to={b.path}
                  className="whitespace-nowrap hover:text-white transition cursor-pointer"
                >
                  {b.label}
                </Link>
              ) : (
                <span className="whitespace-nowrap text-white/70">{b.label}</span>
              )}
              {i < breadcrumbs.length - 1 && (
                <span className="text-white/70 mx-1">→</span>
              )}
            </React.Fragment>
          ))}
        </nav>
      </div>
    </div>

      {/* product pills */}
      <div className="mx-auto max-w-7xl px-4 md:px-6 pt-6 flex flex-wrap gap-2 justify-center">
        {SLUGS.map((slug) => {
          const isActive = slug === activeSlug;
          const item = PRODUCTS[slug];
          return (
            <Button key={slug}
              onClick={() => setActiveSlug(slug)}
              variant={isActive ? "contained" : "outlined"}
              sx={{
                borderRadius: 999, textTransform: "none", fontWeight: 900, px: 2.5, py: 1,
                borderColor: "#cfe8da", color: isActive ? "#0D542B" : "#e8fff2", backgroundColor: isActive ? "#fff" : "transparent",
              }}>
              {item.name}
            </Button>
          );
        })}
      </div>

      {/* product detail */}
      <div id="purchase-block" className="mx-auto max-w-7xl px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="lg:sticky lg:top-24">
            <Gallery hero={product.hero} />
          </div>

          <div className="rounded-2xl p-2">
            <div className="text-2xl font-extrabold">{product.name} — {product.style}</div>
            <Divider className="!my-3 !border-white/10" />

            <div className="text-white/90 overflow-y-auto max-h-[600px] pr-2 custom-scroll">
              {product.subtitle && <div className="text-white/80 text-xl font-semibold">{product.subtitle}</div>}
              {product.title && <div className="text-white text-xl md:text-6xl font-extrabold">{product.title}</div>}
              {product.description && <p className="mt-2 mb-4 text-justify leading-relaxed">{product.description}</p>}

              {product?.ingredients && (
                <>
                  <SectionTitle>Ingredients</SectionTitle>
                  <IngredientsScroller
                    items={Array.isArray(product.ingredients) ? product.ingredients : [
                      product.ingredients.hops ? { title: "Hops", description: product.ingredients.hops.join(", ") } : null,
                      product.ingredients.malts ? { title: "Malts", description: product.ingredients.malts.join(", ") } : null,
                      product.ingredients.yeast ? { title: "Yeast", description: product.ingredients.yeast } : null,
                    ].filter(Boolean)}
                    itemWidth={200}
                  />
                </>
              )}

              {product?.nutrition && (
                <>
                  <SectionTitle>Nutritional values and calories</SectionTitle>
                  <div className="mt-4 text-white rounded-2xl p-6">
                    <h3 className="text-lg font-bold mb-4 border-b border-dashed pb-2 tracking-wide">100 ML CONTAIN ON AVERAGE:</h3>
                    <div className="grid grid-cols-2 gap-y-4 border-t border-dashed pt-4">
                      {product.nutrition.map((n, i) => (
                        <React.Fragment key={i}>
                          <div className="flex flex-col border-r border-dashed pr-4">
                            <div className="flex justify-between text-sm">
                              <span>{n.label}</span>
                              <span className="font-semibold">{n.value}</span>
                            </div>
                            {n.sublabel && n.subvalue && (
                              <div className="text-xs text-white/80 mt-1">{n.sublabel}: <span className="font-semibold">{n.subvalue}</span></div>
                            )}
                          </div>
                          {/* right column details */}
                          <div className="flex justify-between text-sm pl-4">
                            {i === 0 && <><span>of which saturated fatty acids</span><span className="font-semibold">&lt; 0,1 g</span></>}
                            {i === 1 && <><span>of which sugar</span><span className="font-semibold">&lt; 0,5 g</span></>}
                            {i === 2 && <><span>Salt</span><span className="font-semibold">&lt; 0,01 g</span></>}
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {product?.notes && (
                <div className="text-white rounded-2xl p-6 mt-6">
                  <h2 className="text-4xl font-extrabold uppercase leading-tight tracking-wide mb-4">{product.notes.title}</h2>
                  <p className="text-white/90 mb-4 text-sm sm:text-base">{product.notes.description}</p>
                  <ul className="space-y-3 mt-4">
                    {product.notes.points.map((point, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm sm:text-base text-white/90">
                        <span className="text-xl text-white/90">→</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related products section (parallax / clickable) */}
      <RelatedProducts productsMap={PRODUCTS} activeSlug={activeSlug} onSelect={onSelectRelated} />

      {/* FAQ / Reviews */}
      <div className="mx-auto max-w-7xl px-4 md:mt-4 md:px-6 pb-12">
        <Tabs value={tab} onChange={(e, v) => setTab(v)} sx={{ ".MuiTabs-indicator": { backgroundColor: "#fff" }, ".MuiTab-root": { color: "#e8fff2", textTransform: "none", fontWeight: 700 } }}>
          <Tab label="FAQ" />
          <Tab label="Reviews" />
        </Tabs>

        <div className="mt-4">
          {tab === 0 && (
            <div className="space-y-2">
              <Accordion defaultExpanded sx={{ backgroundColor: "rgba(255,255,255,0.06)", color: "#fff" }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>Is it vegan?</AccordionSummary>
                <AccordionDetails>Yes. No animal products are used in brewing or fining.</AccordionDetails>
              </Accordion>
              <Accordion sx={{ backgroundColor: "rgba(255,255,255,0.06)", color: "#fff" }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>How long is the shelf life?</AccordionSummary>
                <AccordionDetails>Best within 6 months when kept cold and away from light.</AccordionDetails>
              </Accordion>
            </div>
          )}
          {tab === 1 && (
            <div className="rounded-2xl bg-white/5 p-5">
              <div className="flex items-center gap-2">
                <Rating value={4.5} precision={0.5} readOnly />
                <div className="text-white/80">4.5 out of 5 (124 ratings)</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
