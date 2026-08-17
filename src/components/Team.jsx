import React from "react";
import { motion } from "framer-motion";
import ceo from "../assets/ceo.png";
import cto from "../assets/cto.png";
import director from "../assets/director.png";
import vicepresident from "../assets/vicepresident.png";

const Team = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      id="team"
      className="min-h-screen flex items-center pb-16 pt-5 bg-linear-to-r from-[#cbbab3] via-[#e2d8d4] to-[#cbbab3]"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10">
          Our
          <span className="text-[#f54608]"> Team</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-6 mb-4">
          <div className="flex flex-col items-center h-70 rounded-2xl transition-transform duration-300 ease-in-out hover:scale-105 hover:opacity-95">
            <img
              src={ceo}
              alt="Salvendar Kovelakar"
              className="h-48 w-48 object-cover"
            />
            <h2 className="mt-3 text-xl text-center">Salvendar Kovelakar</h2>
            <p className="text-white bg-[#f54608] my-2 px-3 py-2 rounded-2xl text-center">
              Founder and CEO
            </p>
          </div>

          <div className="flex flex-col items-center h-70 rounded-2xl transition-transform duration-300 ease-in-out hover:scale-105 hover:opacity-95">
            <img
              src={director}
              alt="Dr.Madhu Chandra.P"
              className="h-48 w-48 object-cover"
            />
            <h2 className="mt-3 text-xl text-center">Dr.Madhu Chandra.P</h2>
            <p className="text-white bg-[#f54608] my-2 px-3 py-2 rounded-2xl text-center">
              Cofounder & Director
            </p>
          </div>

          <div className="flex flex-col items-center h-70 rounded-2xl transition-transform duration-300 ease-in-out hover:scale-105 hover:opacity-95">
            <img
              src={vicepresident}
              alt="Chaitanya Mandala"
              className="h-48 w-48 object-cover"
            />
            <h2 className="mt-3 text-xl text-center">Chaitanya Mandala</h2>
            <p className="text-white bg-[#f54608] my-2 px-3 py-2 rounded-2xl text-center">
              Product Developer
            </p>
          </div>

          <div className="flex flex-col items-center h-70 rounded-2xl transition-transform duration-300 ease-in-out hover:scale-105 hover:opacity-95">
            <img
              src={cto}
              alt="Dinesh Kumar"
              className="h-48 w-48 object-cover"
            />
            <h2 className="mt-3 text-xl text-center">Dinesh Kumar</h2>
            <p className="text-white bg-[#f54608] my-2 px-3 py-2 rounded-2xl text-center">
              Co-founder and CTO
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Team;
