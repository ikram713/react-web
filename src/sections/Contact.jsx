import React from "react";
import { motion } from "framer-motion";
import { slideUpVariants, zoomInVariants } from "./animation";

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-white w-full min-h-screen flex items-center" // 👈 fills screen height
    >
      <div
        className="lg:w-[80%] w-[90%] mx-auto py-[60px] grid grid-cols-1 md:grid-cols-2 gap-[50px]"
      >
        {/* Left text */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={slideUpVariants}
          className="flex flex-col justify-center items-start gap-6"
        >
          <motion.h1
            variants={slideUpVariants}
            className="text-yellow-500 text-2xl"
          >
            CONTACT US
          </motion.h1>

          <motion.h1
            variants={slideUpVariants}
            className="text-black uppercase text-[40px] font-bold leading-tight"
          >
            REACH US FOR ANY QUERY
          </motion.h1>

          <div className="w-[120px] h-[6px] bg-yellow-500"></div>

          <p className="text-xl text-gray-600 mt-8 max-w-2xl">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ut, quam!
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis
            molestiae similique, hic maxime quos voluptas tenetur debitis omnis
            a architecto.
          </p>
        </motion.div>

        {/* Right form */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={slideUpVariants}
          className="flex flex-col justify-center items-start gap-6"
        >
          <motion.form
            initial="hidden"
            whileInView="visible"
            variants={zoomInVariants}
            className="w-full flex flex-col justify-center items-start gap-4"
          >
            <input
              type="text"
              placeholder="Enter Full Name"
              className="px-6 py-3 border-[2px] border-black text-black rounded-lg w-full"
            />
            <input
              type="email"
              placeholder="Enter Email"
              className="px-6 py-3 border-[2px] border-black text-black rounded-lg w-full"
            />
            <input
              type="number"
              placeholder="Enter Phone Number"
              className="px-6 py-3 border-[2px] border-black text-black rounded-lg w-full"
            />
            <textarea
              placeholder="Enter your message"
              rows="4"
              className="px-6 py-3 border-[2px] border-black text-black rounded-lg w-full"
            ></textarea>
          </motion.form>

          <motion.button
            variants={zoomInVariants}
            className="bg-yellow-500 hover:bg-black hover:text-white px-10 py-4 text-black font-bold rounded-lg w-full"
          >
            SUBMIT
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
