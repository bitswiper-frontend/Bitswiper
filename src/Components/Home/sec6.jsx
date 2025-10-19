// src/components/BeerFeatures.jsx
import React from "react";
import { motion } from "framer-motion";
import { FaTint, FaFlask } from "react-icons/fa";
import { GiWheat, GiHops, GiChemicalDrop, GiFactory } from "react-icons/gi";
import { Typography, Button } from "@mui/material";

import BeerCenter from "../../Images/slider/beer-clock.png"; // <-- replace with your uploaded image

const leftFeatures = [
  {
    title: "Selected Malts",
    description: "Nulla imperdiet ultrices quam, et semper nibh fringilla.",
    icon: <GiWheat className="text-yellow-400 text-4xl" />,
  },

  {
    title: "Quality Hops",
    description: "Nulla imperdiet ultrices quam, et semper nibh fringilla.",
    icon: <GiHops className="text-yellow-400 text-4xl" />,
  },

  {
    title: "Special Water",
    description: "Nulla imperdiet ultrices quam, et semper nibh fringilla.",
    icon: <FaTint className="text-yellow-400 text-4xl" />,
  },
];

const rightFeatures = [
  {
    title: "Unique Yeast",
    description:
      "Aenean a porttitor nisl, sed laoreet mauris. Pellentesque fermentum gravida massa.",
    icon: <GiChemicalDrop className="text-yellow-400 text-4xl" />,
  },
  {
    title: "Perennial Recipes",
    description:
      "Aenean a porttitor nisl, sed laoreet mauris. Pellentesque fermentum gravida massa.",
    icon: <FaFlask className="text-yellow-400 text-4xl" />,
  },
  {
    title: "Modern Equipment",
    description:
      "Aenean a porttitor nisl, sed laoreet mauris. Pellentesque fermentum gravida massa.",
    icon: <GiFactory className="text-yellow-400 text-4xl" />,
  },
];

const FeatureCard = ({ icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: 50 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.6, delay }}
    className="flex items-center text-start gap-4 bg-white/5 backdrop-blur-md p-4 mb-6 rounded-xl shadow-md hover:shadow-lg"
  >
    <div className="text-yellow-400">{icon}</div>
    <div>
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="text-sm text-white">{description}</p>
    </div>
  </motion.div>
);

const BeerFeatures = () => {
  return (
    <section className="w-screen bg-green-900 py-12">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 items-center gap-8">
        {/* Left Features */}
        <div className="flex flex-col items-center md:items-end">
          {leftFeatures.map((f, i) => (
            <FeatureCard
              key={i}
              icon={f.icon}
              title={f.title}
              description={f.description}
              delay={i * 0.2}
            />
          ))}
        </div>

        {/* Center Image */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <img
            src={BeerCenter}
            alt="Beer O'Clock"
            className="max-w-full h-auto hover:scale-105 transition-transform duration-500"
          />
        </motion.div>

        {/* Right Features */}
        <div className="flex flex-col items-start md:items-start">
          {rightFeatures.map((f, i) => (
            <FeatureCard
              key={i}
              icon={f.icon}
              title={f.title}
              description={f.description}
              delay={i * 0.2}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BeerFeatures;
