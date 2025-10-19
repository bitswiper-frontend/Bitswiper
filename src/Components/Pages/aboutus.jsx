// src/About.jsx
import React, { useEffect, useMemo } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import HeroImage from "../../Images/Slider/beer3.webp";
import BrewingImage from "../../Images/Slider/process.jpg";
import CommunityImage from "../../Images/Slider/about.jpg";
import AboutImage from "../../Images/Slider/about2.jpg";
import { Link } from "react-router-dom";

export default function About() {
  const { scrollY } = useScroll();
  const yHero = useTransform(scrollY, [0, 600], [0, -120]);
  const yBrew = useTransform(scrollY, [600, 1200], [0, -100]);
  const yCommunity = useTransform(scrollY, [1200, 1800], [0, -80]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const breadcrumbs = useMemo(() => [
    { label: "Home", path: "/home" },
    { label: "Shop", path: "/shop" },
    { label: "Contact Us", path: "/contact" },
    // current page (no link)
  ], ['Home']);

  return (
    <div className="w-screen overflow-hidden font-sans">

      {/* Section 1: Hero */}
      <section className="relative min-h-screen flex items-center bg-[#fdfdfd]">
        <motion.img
          src={HeroImage}
          alt="Hero Beer"
          style={{ y: yHero }}
          className="absolute left-0 w-full h-full object-cover opacity-40"
        />
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative max-w-7xl mx-auto px-6 md:px-12 z-10 flex flex-col md:flex-row items-center gap-12"
        >
          <motion.img
            src={AboutImage}
            alt="Beer"
            className="w-full md:w-1/2 rounded-3xl shadow-2xl"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 100 }}
          />
          <motion.div
            className="md:w-1/2 text-center md:text-left"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-[#0D542B]">
              About Us
            </h1>
            <p className="text-xl md:text-2xl text-gray-800 leading-relaxed mb-6">
              At <span className="text-[#0D542B] font-semibold">Beer</span>, we
              celebrate the craft of brewing and the joy of sharing great beer
              with friends. Our beers are brewed with passion, quality, and
              creativity.
            </p>
            <p className="text-lg md:text-xl text-gray-800 leading-relaxed">
              From our iconic pubs to local events, we create unforgettable
              experiences. Join us on our journey of cheers and good times!
            </p>
          </motion.div>
        </motion.div>
      </section>


      <div className=" w-full bg-[#006B47] border-y-2 border-dashed border-white/60 rounded-[1px]">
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

      {/* Section 2: Brewing Process */}
      <section className="relative min-h-screen flex items-center bg-[#f5f5f5] py-20">
        {/* <motion.img
          src={BrewingImage}
          alt="Brewing Process"
          style={{ y: yBrew }}
          className="absolute right-0 top-0 w-full h-full object-cover opacity-30"
        /> */}
        <motion.div
          className="relative max-w-6xl mx-auto px-6 md:px-12 z-10 flex flex-col md:flex-row items-center gap-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="md:w-1/2 text-left"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#0D542B]">
              Our Brewing Process
            </h2>
            <p className="text-gray-700 text-lg mb-4 leading-relaxed">
              Every batch is crafted using the finest hops and malt. Our brewing
              process combines traditional methods with modern technology to
              create beers with bold flavors and smooth finishes.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              We focus on sustainability, quality, and innovation at every step.
              From fermentation to packaging, our team ensures every sip is
              perfect.
            </p>
          </motion.div>
          <motion.img
            src={BrewingImage}
            alt="Brewing"
            className="md:w-1/2 w-full rounded-3xl shadow-2xl"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 100 }}
          />
        </motion.div>
      </section>

      {/* Section 3: Mission & Community */}
      <section className="relative min-h-screen flex flex-col items-center bg-[#eaf5f0] py-20">
        <motion.img
          src={CommunityImage}
          alt="Community Beer"
          style={{ y: yCommunity }}
          className="absolute left-0 top-0 w-full h-full object-cover opacity-20"
        />
        <motion.div
          className="relative max-w-6xl mx-auto px-6 md:px-12 z-10 flex flex-col gap-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-center text-[#0D542B]">
            Our Mission & Community
          </h2>
          <p className="text-gray-800 text-xl md:text-2xl leading-relaxed text-center max-w-3xl mx-auto">
            We aim to bring people together over the love of beer. Our mission
            is to create a welcoming community where everyone can celebrate,
            learn, and enjoy craft beer experiences. We host local events, pub
            gatherings, and community-driven programs to spread the joy of
            beer culture.
          </p>

          <motion.div
            className="grid md:grid-cols-3 gap-6 mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {["Quality Brewing", "Sustainable Practices", "Community Events"].map(
              (item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.07, y: -5, boxShadow: "0px 15px 30px rgba(0,0,0,0.2)" }}
                  transition={{ type: "spring", stiffness: 150, damping: 15 }}
                  className="bg-white p-8 rounded-3xl shadow-lg text-center"
                >
                  <h3 className="font-extrabold text-2xl mb-3 text-[#0D542B]">
                    {item}
                  </h3>
                  <p className="text-gray-700 text-base">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent vitae eros eget tellus tristique bibendum.
                  </p>
                </motion.div>
              )
            )}
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
