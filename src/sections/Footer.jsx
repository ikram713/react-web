import React from "react";
import { FaCopyright } from "react-icons/fa";
import { Link } from "react-scroll";
import { FaArrowUp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full bg-black text-white flex flex-col justify-center items-center gap-3 py-6 mt-auto">
      {/* Copyright */}
      <div className="flex justify-center items-center gap-2 text-sm md:text-base">
        <FaCopyright />
        <span>2023 Prime Structures. All rights reserved.</span>
      </div>

      {/* Back to top button */}
    </footer>
  );
};

export default Footer;
