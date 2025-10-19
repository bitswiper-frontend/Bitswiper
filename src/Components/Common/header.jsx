// src/Components/Header.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { FaInstagram, FaFacebookF, FaTwitter, FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";
import BeerBottle from "../../Images/Slider/bottleslide.png";
import LangSwitcherCompact from "../GoogleTranslateDropdown";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  // ✅ Menu items with navigation paths
  const menuItems = [
    { label: "Home", path: "/" },
    { label: "About Us", path: "/about" },
    { label: "Beers", path: "/shop" },
    { label: "Events", path: "/events" },
    { label: "Contact", path: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-transparent">
      {/* Top Navbar */}
      <nav className="flex justify-between items-center px-4 md:px-10 h-20 bg-transparent">
        {/* Left - Social icons */}
        <div className="flex items-center gap-3 md:gap-5 text-white">
          <a
            href="https://www.instagram.com/air.spirits/?utm_source=qr&igsh=MWhja3Nrenl2MTRyMA%3D%3D#"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram
              size={20}
              className="cursor-pointer hover:text-pink-600 transition-colors duration-300"
            />
          </a>
          <FaFacebookF
            size={20}
            className="cursor-pointer hover:text-blue-600 transition-colors duration-300"
          />
          <FaTwitter
            size={20}
            className="cursor-pointer hover:text-sky-500 transition-colors duration-300"
          />
          <FaWhatsapp
            size={20}
            className="cursor-pointer hover:text-green-600 transition-colors duration-300"
          />
        </div>

        {/* Right - Language switcher & menu icon */}
        <div className="flex items-center gap-4 text-white">
          <LangSwitcherCompact />
          <HiMenuAlt3
            size={28}
            className="cursor-pointer hover:text-yellow-400 transition duration-300"
            onClick={() => setMenuOpen(true)}
          />
        </div>
      </nav>

      {/* Sidebar Menu (mobile + desktop) */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Dark backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className=" inset-0 z-40"
              onClick={() => setMenuOpen(false)}
            />

            {/* Slide-in Sidebar */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 80, damping: 20 }}
              className="fixed top-0 right-0 w-[65%] sm:w-[50%] md:w-[30%] h-screen bg-transparent z-50 flex flex-col"
            >
              {/* Close button */}
              <div className="absolute top-5 right-5 z-50">
                <HiX
                  size={30}
                  className="text-white cursor-pointer hover:text-yellow-400 transition-colors duration-300"
                  onClick={() => setMenuOpen(false)}
                />
              </div>

              {/* Bottle image background */}
              <div className="relative w-full h-full flex justify-center items-center">
                <img
                  src={BeerBottle}
                  alt="Beer Bottle"
                  className="w-full h-full object-cover opacity-70 absolute inset-0"
                />

                {/* Menu Items */}
                <motion.ul
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="relative flex flex-col gap-8 text-center text-white text-2xl font-semibold"
                >
                  {menuItems.map((item, i) => (
                    <motion.li
                      key={i}
                      whileHover={{ scale: 1.1, color: "#FFD700" }}
                      transition={{ type: "spring", stiffness: 200 }}
                      className="cursor-pointer"
                      onClick={() => setMenuOpen(false)}
                    >
                      <Link to={item.path}>{item.label}</Link>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
