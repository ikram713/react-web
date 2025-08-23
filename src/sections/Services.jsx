import React from "react";
import { motion } from "framer-motion";
import { slideUpVariants } from "./animation";
import { allServices } from "./export";

const Services = () => {
  return (
    <div id="services" className="w-full bg-white">
      <motion.div
        initial="hidden"
        whileInView="visible"
        variants={slideUpVariants}
        className="w-[90%] max-w-[1200px] m-auto py-[60px] flex flex-col justify-between items-center gap-[20px]"
      >
        <motion.h1
          variants={slideUpVariants}
          className="text-yellow-500 text-2xl"
        >
          SPECIAL OFFER
        </motion.h1>

        <motion.h1
          variants={slideUpVariants}
          className="text-black uppercase text-[40px] font-bold text-center"
        >
          OUR BEST SERVICES
        </motion.h1>

        <motion.div
          variants={slideUpVariants}
          className="w-[120px] h-[6px] bg-yellow-500"
        ></motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={slideUpVariants}
          className="w-full grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-8 mt-[30px]"
        >
          {allServices.map((service, index) => (
            <motion.div
              key={index}
              variants={slideUpVariants}
              className="p-6 rounded-lg flex flex-col items-start gap-4"
            >
              <img
                src={service.icon}
                alt={service.title}
                className="w-[70px] border-2 border-yellow-500 hover:bg-yellow-500 rounded-lg p-2"
              />
              <div className="flex flex-col gap-2">
                <h1 className="text-xl font-bold text-black">
                  {service.title}
                </h1>
                <p className="text-[18px] text-gray-700">{service.about}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Services;
