import React, { useEffect } from "react";
import { motion } from "framer-motion";

export default function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f9fafb] to-[#f1f5f9] text-gray-800 font-sans py-20 px-6 md:px-24">
      {/* Page Container */}
      <motion.div
        className="max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {/* Header */}
        <motion.h1
          className="text-4xl md:text-5xl font-bold text-center mb-8 text-gray-900"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Privacy Policy
        </motion.h1>

        <p className="text-center text-gray-500 mb-12">
          Last updated: October 2025
        </p>

        {/* Intro */}
        <motion.p
          className="text-lg text-gray-700 leading-relaxed mb-10 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          At <span className="font-semibold text-gray-900">Bitswiper</span>, we
          value your privacy and are committed to protecting your personal
          information. This policy outlines how we collect, use, and safeguard
          your data when you use our products, services, or visit our website.
        </motion.p>

        {/* Main Sections */}
        <div className="space-y-10 text-gray-700 text-base leading-relaxed">
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">
              1. Information We Collect
            </h2>
            <p>
              We may collect information such as your name, email address,
              contact details, and usage data when you interact with our
              website. This helps us improve our services, enhance your user
              experience, and respond to your inquiries.
            </p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">
              2. How We Use Your Data
            </h2>
            <p>
              The information we collect is used to provide, maintain, and
              improve our services. We may also use it to communicate updates,
              ensure security, and comply with legal obligations.
            </p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">
              3. Cookies & Tracking Technologies
            </h2>
            <p>
              Bitswiper uses cookies and analytics tools to understand user
              behavior and enhance your experience. You can control cookies
              through your browser settings, though some features may be
              limited.
            </p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">
              4. Data Security
            </h2>
            <p>
              We take your security seriously and use advanced encryption,
              firewalls, and monitoring tools to protect your personal
              information from unauthorized access or misuse.
            </p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">
              5. Your Rights
            </h2>
            <p>
              You may request to access, update, or delete your personal data.
              For any privacy-related requests, please reach out to us at{" "}
              <a
                href="mailto:privacy@bitswiper.com"
                className="text-green-700 font-medium hover:underline"
              >
                privacy@bitswiper.com
              </a>
              .
            </p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">
              6. Updates to This Policy
            </h2>
            <p>
              Bitswiper may occasionally update this Privacy Policy to reflect
              changes in technology, legal requirements, or our business
              practices. The latest version will always be available on this
              page.
            </p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">
              7. Contact Us
            </h2>
            <p>
              For questions, concerns, or feedback regarding this Privacy
              Policy, please contact us at:
            </p>
            <p className="mt-2">
              📧{" "}
              <a
                href="mailto:privacy@bitswiper.com"
                className="text-green-700 font-medium hover:underline"
              >
                privacy@bitswiper.com
              </a>
              <br />
              📍 Bitswiper Technologies, Bengaluru, India
            </p>
          </motion.section>
        </div>
      </motion.div>
    </div>
  );
}
