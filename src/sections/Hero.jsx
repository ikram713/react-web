import React from "react";
import heroimg from "../assets/heroimg.png";
import backgroundImage from "../assets/homeimg.webp";
import { motion } from "framer-motion";
import { slideUpVariants, zoomInVariants } from "./animation";

const Hero = () => {
  return (
    <div
      id="hero"
      className="relative w-full min-h-screen flex items-center bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      {/* Reduced overlay opacity */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        variants={slideUpVariants}
        className="relative z-10 lg:w-[60%] w-full flex flex-col justify-center items-start lg:gap-8 gap-4 px-[20px] lg:px-[150px] ml-12" // Added ml-12 here
      >
        <motion.h1
          variants={slideUpVariants}
          className="text-yellow-500 text-2xl font-bold"
        >
          We are builders
        </motion.h1>

        <motion.h1
          variants={slideUpVariants}
          className="text-white uppercase text-[50px] font-bold leading-tight"
        >
          we will build your dream
        </motion.h1>
        <div className="w-[120px] h-[6px] bg-yellow-500"></div>
        <p className='text-white text-[20px] font-medium'>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis molestiae similique, 
          hic maxime quos voluptas tenetur debitis omnis a architecto.
        </p>
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={zoomInVariants}
          className="flex flex-wrap gap-6 mt-8"
        >
          <motion.button
            variants={zoomInVariants}
            className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-bold text-lg py-4 px-10 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center"
          >
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
            </svg>
            Read More
          </motion.button>
          
          <motion.button
            variants={zoomInVariants}
            className="border-2 border-white hover:border-yellow-500 text-white hover:text-yellow-500 font-bold text-lg py-4 px-10 rounded-xl transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center"
          >
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
            </svg>
            REACH US
          </motion.button>
        </motion.div>
      </motion.div>
      <div className="w-[40%] flex flex-col justify-end items-end">
       <motion.img
       initial="hidden"
       whileInView="visible"
       variants={zoomInVariants}
       src={heroimg}
       alt="hero img"
       className="lg:h-[600px] h-[300px] lg:mb-[-100px]"
       />
       
      </div>
    </div>
  );
};

export default Hero;