import React from "react";
import { motion } from "framer-motion";
import { slideUpVariants } from "./animation";
import { planning } from "./export"; 

const Working = () => {
  return (
    <div id="working" className="w-full bg-white">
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
          STEP BY STEP
        </motion.h1>

        <motion.h1
          variants={slideUpVariants}
          className="text-black uppercase text-[40px] font-bold text-center"
        >
          HOW IT'S WORKING
        </motion.h1>

        <motion.div
          variants={slideUpVariants}
          className="w-[120px] h-[6px] bg-yellow-500"
        ></motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={slideUpVariants}
          className="w-full grid lg:grid-cols-4 md:grid-cols-4 grid-cols-1 justify-center items-start gap-[20px] mt-[30px]"
        >
          {planning.map((item, index) => (
            <motion.div
              key={index}
              variants={slideUpVariants}
              className="flex flex-col justify-center items-center gap-5 border-2 border-yellow-400 rounded-mg p-6"
            >
              <div>
                {/* render the icon */}
                <item.icon className="size-[80px] bg-yellow-500 hover:bg-black hover:fill-white p-4 rounded-full cursor-pointer" />
              </div>
              <h1 className="text-2xl font-bold uppercase ">{item.title}</h1>
              <p className="text-[20px] text-center text-gray-600">{item.about}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Working;
