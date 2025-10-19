// src/pages/ContactUs.jsx
import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import ContactImage from "../../Images/banner/landing3.jpg";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    consent: false,
  });

  const { scrollY } = useScroll();
  const yHero = useTransform(scrollY, [0, 300], [0, -80]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.consent) {
      alert("Please accept the privacy policy to continue.");
      return;
    }
    alert("Thank you for contacting us! We’ll get back to you soon.");
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
      consent: false,
    });
  };

  return (
    <div className="w-full overflow-hidden font-sans bg-[#f9fafb] text-gray-800">
      {/* ---------------------- HERO SECTION ---------------------- */}
      <section className="relative h-[75vh] flex items-center justify-center overflow-hidden">
        <motion.div
          style={{
            backgroundImage: `url(${ContactImage})`,
            y: yHero,
          }}
          className="absolute inset-0 bg-cover bg-center brightness-[0.4]"
        />
        <motion.div
          className="relative z-10 text-center px-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-5xl md:text-6xl font-extrabold text-yellow-400 mb-4 drop-shadow-md">
            Contact Us
          </h1>
          <p className="text-lg md:text-2xl text-white max-w-3xl mx-auto leading-relaxed">
            Have a question, suggestion, or just want to say cheers? We’d love to hear from you!
          </p>
        </motion.div>
      </section>

      {/* ---------------------- CONTACT FORM + INFO ---------------------- */}
      <section className="relative py-20 px-6 md:px-10 lg:px-16">
        <motion.div
          className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-start"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          {/* ---------- CONTACT FORM ---------- */}
          <motion.form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 flex flex-col gap-6"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-3xl font-bold text-[#0D542B] mb-4">
              Send Us a Message
            </h2>
            <p className="text-gray-600 mb-4">
              Fill in the details below and we’ll get back to you as soon as possible.
            </p>

            {[
              { name: "name", label: "Full Name", type: "text" },
              { name: "email", label: "Email Address", type: "email" },
              { name: "subject", label: "Subject", type: "text" },
              { name: "message", label: "Message", type: "textarea" },
            ].map((field, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * idx }}
              >
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  {field.label}
                </label>
                {field.type === "textarea" ? (
                  <textarea
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    required
                    className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400 placeholder-gray-400 transition-all resize-none h-32"
                    placeholder={`Enter your ${field.label.toLowerCase()}`}
                  />
                ) : (
                  <input
                    type={field.type}
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    required
                    className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400 placeholder-gray-400 transition-all"
                    placeholder={`Enter your ${field.label.toLowerCase()}`}
                  />
                )}
              </motion.div>
            ))}

            {/* Checkbox */}
            <motion.div className="flex items-start gap-3 mt-2">
              <input
                type="checkbox"
                name="consent"
                checked={formData.consent}
                onChange={handleChange}
                className="mt-1 w-5 h-5 accent-yellow-400"
                required
              />
              <span className="text-gray-600 text-sm leading-snug">
                I agree to the{" "}
                <a
                  href="#"
                  className="underline text-yellow-500 hover:text-yellow-400"
                >
                  Privacy Policy
                </a>
                .
              </span>
            </motion.div>

            {/* Submit Button */}
            <motion.button
              style={{ backgroundColor: "black", color: "white" }}
              className="mt-6 w-full font-bold py-4 rounded-xl text-lg shadow-md"
              whileTap={{ scale: 0.97 }}
            >
              Send Message
            </motion.button>
          </motion.form>

          {/* ---------- CONTACT INFO ---------- */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="flex flex-col gap-8"
          >
            <h3 className="text-3xl font-bold text-[#0D542B]">
              Get In Touch
            </h3>

            <div className="space-y-4 text-lg text-gray-700">
              <p className="flex flex-col">
                <span className="font-semibold text-yellow-500">📍 Address</span>
                <span>Brewery HQ – Bengaluru, India</span>
                <span>Craft Beer Factory – Goa, India</span>
              </p>

              <p>
                <span className="font-semibold text-yellow-500">📧 Email:</span>{" "}
                <a
                  href="mailto:contact@beer.com"
                  className="underline hover:text-yellow-500"
                >
                  contact@beer.com
                </a>
              </p>

              <p>
                <span className="font-semibold text-yellow-500">📞 Phone:</span>{" "}
                +91 98765 43210
              </p>
            </div>

            {/* Map Section */}
            <motion.div
              className="w-full h-72 md:h-96 rounded-2xl overflow-hidden shadow-xl border border-gray-200"
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.4 }}
            >
              <iframe
                title="Beer Locations"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31178.616392273477!2d77.5672707!3d12.9715986!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670e80d7d3b%3A0xa6db18c95c09118a!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1697600000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                className="border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
