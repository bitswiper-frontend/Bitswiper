// src/Components/Common/Footer.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Mail } from "lucide-react";

// assets
import ClosedBottle from "../../Images/banner/logo.svg";
import OpenBottle from "../../Images/Slider/bottle.png";
import FooterBg from "../../Images/Slider/fslide.png";
import Logo from "../../Images/banner/logo1.png";

const fadeUp = (i = 0) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay: 0.06 * i },
  viewport: { once: true, amount: 0.3 },
});

export default function Footer() {
  const [hoverLeft, setHoverLeft] = useState(false);
  const [hoverRight, setHoverRight] = useState(false);

  const quickLinks = [
    { label: "Home", href: "/home" },
    { label: "About Us", href: "/about" },
    { label: "Products", href: "/shop" },
    { label: "Contact", href: "/contact" },
  ];

  const usefulLinks = [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms and Conditions", href: "#" },
    { label: "FAQ", href: "#" },
    { label: "Support", href: "#" },
  ];

  const onSubmit = (e) => {
    e.preventDefault();
    // TODO: hook your newsletter backend here
  };

  return (
    <footer className="relative w-screen overflow-hidden bg-[#0D542B] text-white">
      {/* Background image and dark overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20 pointer-events-none"
        style={{ backgroundImage: `url(${FooterBg})` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-black/70 pointer-events-none" />

    

      {/* Decorative right bottle (hidden on small screens) */}
      <div className="hidden md:block">
        <button
          onMouseEnter={() => setHoverRight(true)}
          onMouseLeave={() => setHoverRight(false)}
          onFocus={() => setHoverRight(true)}
          onBlur={() => setHoverRight(false)}
          aria-label="Decorative bottle right"
          className="pointer-events-auto absolute right-24 bottom-38 z-20"
          style={{ background: "transparent", border: "0", padding: 0 }}
        >
          <motion.img
            src={hoverRight ? OpenBottle : ClosedBottle}
            alt="Decorative bottle right"
            initial={{ opacity: 0, x: 40 }}
            animate={hoverRight ? { rotate: 10, y: -10, x: 0, opacity: 1 } : { rotate: 0, y: 0, x: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            className="w-20 md:w-44 lg:w-74 select-none pointer-events-none"
            draggable={false}
          />
        </button>
      </div>

      {/* Content */}
      <div className="relative max-w-8xl mx-auto px-5 sm:px-6 lg:px-18 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-10">
          {/* Brand / Address */}
          <motion.div {...fadeUp(0)}>
            <div className="flex items-center gap-3">
              <img src={Logo} alt="Brand Logo" className="h-12 object-contain" />
              <div>
                <div className="text-2xl font-extrabold leading-none">ALPENREIN</div>
                <div className="text-[11px] tracking-[0.18em] text-yellow-400">
                  CRAFT BEER & BREWERY
                </div>
              </div>
            </div>

            <p className="mt-4 text-white/80 leading-relaxed text-start">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod.
            </p>

            <div className="mt-5 space-y-2 text-white/80">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-yellow-400 mt-1" />
                <span>Jl. Raya Ubud No.88, Bali 80571</span>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="h-4 w-4 text-yellow-400 mt-1" />
                <span>support@domain.com</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div {...fadeUp(1)}>
            <h4 className="text-xl lg:pl-10 font-extrabold">Quick Links</h4>
            <ul className=" lg:pl-10 mt-4 space-y-3 ">
              {quickLinks.map((l, i) => (
                <li key={i}>
                  <a
                    href={l.href}
                    className="inline-flex items-center text-start gap-2 text-white/85 hover:text-yellow-400 transition-colors"
                  >
                    <span className="inline-block text-start h-1.5 w-1.5 rounded-full bg-yellow-400" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Useful Links */}
          <motion.div {...fadeUp(2)}>
            <h4 className="text-xl font-extrabold">Useful Links</h4>
            <ul className="mt-4 space-y-3">
              {usefulLinks.map((l, i) => (
                <li key={i}>
                  <a
                    href={l.href}
                    className="inline-flex items-center gap-2 text-white/85 hover:text-yellow-400 transition-colors"
                  >
                    <span className="inline-block text-start h-1.5 w-1.5 rounded-full bg-yellow-400" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

        </div>

        {/* Divider */}
        <div className="mt-10 border-t border-white/10" />

        {/* Bottom line */}
        <div className="mt-4 flex flex-col md:flex-row items-center justify-between text-white/70 text-xs sm:text-sm">
          <div>Craft Beer & Brewery ALPENREIN</div>
          <div>Copyright © 2025. All Rights Reserved.</div>
        </div>
      </div>
    </footer>
  );
}
