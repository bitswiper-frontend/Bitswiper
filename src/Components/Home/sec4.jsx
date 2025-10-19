import React from "react";
import { motion } from "framer-motion";
import Img1 from "../../Images/home/1.gif"; // replace with your images
import Img2 from "../../Images/home/2.jpg";

const QualitySection = () => {
  return (
    <div className="w-screen bg-white py-20 px-5 md:px-10 lg:px-12 flex flex-col lg:flex-row items-center gap-10">

      {/* Left Images */}
      <div className="flex flex-col md:flex-row gap-5 w-screen lg:w-1/2">
        <motion.img
          src={Img1}
          alt="Beer 1"
          className="w-full h-auto rounded-lg shadow-lg object-cover"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        />
        <motion.img
          src={Img2}
          alt="Beer 2"
          className="w-full h-auto rounded-lg shadow-lg object-cover"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        />
      </div>

      {/* Right Content */}
      <motion.div
        className="w-full lg:w-1/2 flex flex-col gap-6"
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl text-[#0D542B] font-bold uppercase">Quality That Stands Out</h2>
        <span className="block w-16 h-1 bg-[#0D542B] rounded mt-2 mb-4"></span>
        <p className="text-gray-600 leading-relaxed">
          I have no involvement with vain pleasures, you see the dangers removed, I have nothing to seek. I am involved in dangers, a certain part is his and so on.
        </p>

        {/* Progress Bars */}
        <div className="flex flex-col gap-4 mt-4">
          <ProgressBar label="Brewery Process" value={97} />
          <ProgressBar label="Filtering" value={89} />
          <ProgressBar label="Conditioning" value={56} />
        </div>
      </motion.div>
    </div>
  );
};

// ProgressBar Component
const ProgressBar = ({ label, value }) => {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="font-bold">{label}</span>
        <span className="font-semibold">{value}%</span>
      </div>
      <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden">
        <motion.div
          className="h-3 bg-yellow-400 rounded-full"
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
        />
      </div>
    </div>
  );
};

export default QualitySection;
