import { div, nav } from "framer-motion/client";
import React, { useState } from "react";
import { FaBars } from "react-icons/fa";
import { FaXmark } from "react-icons/fa6";
import logo from "../assets/Wallenc-Logo.png";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  return (
    <nav className="fixed w-full z-50 bg-[#e2d8d4] backdrop-blur-sm py-4 px-8 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <div>
          <a href="#">
            <img src={logo} alt="logo img" className="h-20" />
          </a>
        </div>
        <div className="hidden xl:flex space-x-10">
          <a
            href="#home"
            className="relative text-[#000000] transition duration-300 hover:text-[#f54608] group"
          >
            <span>Home</span>
            <span className="absolute w-0 h-0.5 left-0 -bottom-1 bg-[#f54608] transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a
            href="#about"
            className="relative text-[#000000] transition duration-300 hover:text-[#f54608] group"
          >
            <span>About</span>
            <span className="absolute w-0 h-0.5 left-0 -bottom-1 bg-[#f54608] transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a
            href="#products"
            className="relative text-[#000000] transition duration-300 hover:text-[#f54608] group"
          >
            <span>Products</span>
            <span className="absolute w-0 h-0.5 left-0 -bottom-1 bg-[#f54608] transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a
            href="#projects"
            className="relative text-[#000000] transition duration-300 hover:text-[#f54608] group"
          >
            <span>Our Projects</span>
            <span className="absolute w-0 h-0.5 left-0 -bottom-1 bg-[#f54608] transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a
            href="#team"
            className="relative text-[#000000] transition duration-300 hover:text-[#f54608] group"
          >
            <span>Team</span>
            <span className="absolute w-0 h-0.5 left-0 -bottom-1 bg-[#f54608] transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a
            href="#contact"
            className="relative text-[#000000] transition duration-300 hover:text-[#f54608] group"
          >
            <span>Contact Us</span>
            <span className="absolute w-0 h-0.5 left-0 -bottom-1 bg-[#f54608] transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a
            href="#careers"
            className="relative text-[#000000] transition duration-300 hover:text-[#f54608] group"
          >
            <span>Careers</span>
            <span className="absolute w-0 h-0.5 left-0 -bottom-1 bg-[#f54608] transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a
            href="#news"
            className="relative text-[#000000] transition duration-300 hover:text-[#f54608] group"
          >
            <span>News</span>
            <span className="absolute w-0 h-0.5 left-0 -bottom-1 bg-[#f54608] transition-all duration-300 group-hover:w-full"></span>
          </a>
        </div>
        <div className="hidden xl:flex">
          <button className="mr-3 text-[#ffffff] py-2 px-3 rounded-4xl bg-[#000000] transition-transform duration-300 ease-in-out hover:scale-105 hover:opacity-75">
            Sign Up
          </button>
          <button className=" text-white py-2 px-4 rounded-4xl bg-[#f54608] transition-transform duration-300 ease-in-out hover:scale-105 hover:opacity-75">
            Login
          </button>
        </div>
        {/* Hamburger and Cross */}
        <div className="xl:hidden">
          {showMenu ? (
            <FaXmark
              onClick={() => setShowMenu(!showMenu)}
              className="text-2xl cursor-pointer text-black"
            />
          ) : (
            <FaBars
              onClick={() => setShowMenu(!showMenu)}
              className="text-2xl cursor-pointer"
            />
          )}
        </div>

        {/* Hamburger and Cross */}
      </div>

      {/* Mobile view menus */}
      {showMenu && (
        <>
          <div className="xl:hidden mt-4 h-screen rounded-lg p-4 flex flex-col items-center space-y-4 text-center justify-center">
            <span>
              <a
                href="#signup"
                onClick={() => setShowMenu(!showMenu)}
                className="mr-3 text-center text-[#ffffff] py-2 px-4 rounded-4xl bg-[#000000] group"
              >
                Sign Up
              </a>
              <a
                href="#login"
                onClick={() => setShowMenu(!showMenu)}
                className="text-center text-white py-2 px-4 rounded-4xl bg-[#f54608] group"
              >
                Login
              </a>
            </span>

            <a
              onClick={() => setShowMenu(!showMenu)}
              href="#home"
              className="relative text-[#000000] group"
            >
              <span>Home</span>
            </a>
            <a
              onClick={() => setShowMenu(!showMenu)}
              href="#about"
              className="relative text-[#000000] group"
            >
              <span>About</span>
            </a>
            <a
              onClick={() => setShowMenu(!showMenu)}
              href="#products"
              className="relative text-[#000000] group"
            >
              <span>Products</span>
            </a>
            <a
              onClick={() => setShowMenu(!showMenu)}
              href="#projects"
              className="relative text-[#000000] group"
            >
              <span>Our Projects</span>
            </a>
            <a
              onClick={() => setShowMenu(!showMenu)}
              href="team"
              className="relative text-[#000000] group"
            >
              <span>Team</span>
            </a>
            <a
              onClick={() => setShowMenu(!showMenu)}
              href="#contact"
              className="relative text-[#000000] group"
            >
              <span>Contact Us</span>
            </a>
            <a
              onClick={() => setShowMenu(!showMenu)}
              href="#careers"
              className="relative text-[#000000] group"
            >
              <span>Careers</span>
            </a>
            <a
              onClick={() => setShowMenu(!showMenu)}
              href="#news"
              className="relative text-[#000000] group"
            >
              <span>News</span>
            </a>
          </div>
        </>
      )}
    </nav>
  );
};

export default Navbar;
