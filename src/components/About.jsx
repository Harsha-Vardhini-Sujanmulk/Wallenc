import React from "react";
import { motion } from "framer-motion";
const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      id="about"
      className="py-20 bg-[#cbbab3] flex items-center justify-center"
    >
      <div className="container mx-0 px-6">
        <h2 className="text-3xl font-bold text-center mb-4">
          About
          <span className="text-[#f54608]"> Us</span>
        </h2>
        <p className="text-center max-w-200 mx-auto mb-16">
          At Wallenc, we believe true innovation is about creating real
          change—solutions that make everyday life safer, smarter, and more
          compassionate. Our focus isn’t just on technology, but on solving
          problems that impact people, communities, and the world around us.
        </p>
      </div>
    </motion.div>
  );
};

export default About;
