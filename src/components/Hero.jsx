import { motion } from "framer-motion";
import building from "../assets/building.png";

const Hero = () => {
  const text = "Wallencryption Technologies";

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      id="home"
      className="min-h-screen flex items-center pb-16 pt-20 bg-linear-to-r from-[#cbbab3] via-[#e2d8d4] to-[#cbbab3]"
    >
      <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center justify-between">
        {/* left side content */}
        <div className="lg:w-1/2 mb-10 lg:mb-0 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-4">
            {text.split("").map((char, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.08, duration: 0.05 }}
                className={index >= 15 ? "text-[#f54608]" : "text-black"}
              >
                {char}
              </motion.span>
            ))}
          </h1>
          <p className="text-lg ">
            A product based startup in India which focuses on designing and
            developing physical encryption technologies.
          </p>
        </div>
        {/* right side content */}
        <div className="flex justify-center">
          <img src={building} alt="building img" className="h-80" />
        </div>
      </div>
    </motion.div>
  );
};

export default Hero;
