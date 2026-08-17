import { useState } from "react";
import { motion } from "framer-motion";
import { FiSend } from "react-icons/fi";
import { FiMapPin, FiMail } from "react-icons/fi";
const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    // Connect your Supabase function here
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      id="contact"
      className="py-20 bg-[#e2d8d4]"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-center lg:justify-between">
          {/* LEFT — heading, with room to breathe */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <h2 className="text-3xl text-center sm:text-4xl font-bold leading-tight">
              Contact<span className="text-[#f54608]"> Us</span>
            </h2>
            <p className="my-4 text-[#1d1413]/60 text-center">
              Have a question or a project in mind? Send us a message and we'll
              get back to you shortly.
            </p>

            <div className="grid grid-cols-1 gap-10 justify-items-center sm:grid-cols-2 sm:justify-items-start">
              {/* Location */}
              <div className="flex items-start gap-3">
                <div className="shrink-0">
                  <FiMapPin size={25} className="text-[#f54608]" />
                </div>

                <div>
                  <h3 className="text-base font-bold">Our Location</h3>

                  <p className="mt-3 text-sm leading-5 text-[#1d1413]/70">
                    Ratan Tata Innovation Hub (RTIH), 4th
                    <br />
                    Floor, Mayuri Techpark, Electronic city
                    <br />
                    Mangalagiri 522503, Andhra Pradesh,
                    <br />
                    India.
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3">
                <div className="shrink-0">
                  <FiMail size={25} className="text-[#f54608]" />
                </div>

                <div>
                  <h3 className="text-base font-bold">Reach Us Out </h3>

                  <a
                    href="mailto:sujanmulkharshavardhini@gmail.com"
                    className="mt-2 block text-sm text-[#1d1413]/70 hover:text-[#f54608]"
                  >
                    Info@wallenc.com
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT — smaller form card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="
    mx-auto
    w-95
    max-w-full
    shrink-0
    rounded-2xl
    bg-[#cbbab3]
    p-6
    shadow-xl
    shadow-[#1d1413]/10
    lg:mx-0
  "
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <h1 className="text-xl font-bold mb-1 text-center">
                Send Us a Message
              </h1>

              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-sm font-semibold text-[#1d1413]"
                >
                  Full Name<span className="text-[#f54608]">*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full rounded-lg border border-[#cbbab3] bg-white px-3.5 py-2.5 text-sm text-[#1d1413] outline-none transition-all placeholder:text-[#cbbab3] focus:border-[#f54608] focus:ring-2 focus:ring-[#f54608]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-semibold text-[#1d1413]"
                >
                  Email<span className="text-[#f54608]">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className="w-full rounded-lg border border-[#cbbab3] bg-white px-3.5 py-2.5 text-sm text-[#1d1413] outline-none transition-all placeholder:text-[#cbbab3] focus:border-[#f54608] focus:ring-2 focus:ring-[#f54608]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="mb-1.5 block text-sm font-semibold text-[#1d1413]"
                >
                  Phone Number<span className="text-[#f54608]">*</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 XXXXX XXXXX"
                  required
                  className="w-full rounded-lg border border-[#cbbab3] bg-white px-3.5 py-2.5 text-sm text-[#1d1413] outline-none transition-all placeholder:text-[#cbbab3] focus:border-[#f54608] focus:ring-2 focus:ring-[#f54608]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-semibold text-[#1d1413]"
                >
                  Message<span className="text-[#f54608]">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Type your message here..."
                  rows={4}
                  required
                  className="w-full resize-none rounded-lg border border-[#cbbab3] bg-white px-3.5 py-2.5 text-sm text-[#1d1413] outline-none transition-all placeholder:text-[#cbbab3] focus:border-[#f54608] focus:ring-2 focus:ring-[#f54608]/10"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#f54608] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#f54608]/20 transition-colors duration-300 hover:bg-[#d93d05]"
              >
                Send Message
                <FiSend size={17} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;
