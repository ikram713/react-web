import React from "react";
import { motion } from "framer-motion";
import { slideUpVariants, zoomInVariants } from "./animation";

const About = () => {
    return (
        <div className="lg:w-[80%] w-[90%] mx-auto my-16 py-[60px] flex lg:flex-row flex-col justify-between items-start gap-[50px]" id="about">
            <motion.div
                initial="hidden"
                whileInView="visible"
                variants={slideUpVariants}
                className="lg:w-[60%] w-full flex flex-col justify-center items-start gap-6 ml-8"
            >
                <motion.h1
                    variants={slideUpVariants}
                    className="text-yellow-500 text-2xl "
                >
                    Welcome TO 
                </motion.h1>
                <motion.h1
                    variants={slideUpVariants}
                    className="text-white uppercase text-[40px] font-bold leading-tight"
                >
                    Prime Construction
                </motion.h1>
                
                {/* Separator line - moved paragraph outside of this div */}
                <div className="w-[120px] h-[6px] bg-yellow-500"></div>
                
                {/* Paragraph moved to its own element */}
                <p className="text-xl text-gray-50 mt-8 max-w-2xl">
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ut, quam! 
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis molestiae similique, 
                    hic maxime quos voluptas tenetur debitis omnis a architecto.
                </p>
            </motion.div>

            <motion.div
            initial="hidden"
            whileInView="visible"
            variants={slideUpVariants}
            className="lg:w-[40%] w-full flex flex-col justify-center items-start gap-6 "
            >
            <p className="text-white text-lg text-justify ml-8 ">Lorem, ipsum dolor sit amet consectetur adipisicing elit. 
                Sint officiis, voluptates molestiae libero vero,
                necessitatibus maiores suscipit ab cupiditate ducimus reprehenderit saepe alias. Ex,
                quo quod minus magnam porro voluptatibus quos est eveniet, 
                doloribus dolor culpa itaque consequuntur odio iste dolorum ad sunt sequi eaque ullam dignissimos nesciunt tempora nobis, 
                quasi dolores. Est nulla error amet adipisci maiores, illo quaerat ducimus eius temporibus eum incidunt aliquam doloremque praesentium,
                autem commodi aut omnis, ex cum soluta. Esse, quod incidunt aspernatur fuga ea vero voluptates sint, amet fugit nesciunt earum blanditiis beatae et,
                non labore laboriosam explicabo cupiditate rem nihil veniam! Quia.</p>
                <motion.button
                variants={zoomInVariants}
                className="bg-yellow-500 hover:bg-white hover:text-black px-10 py-3 rounded-lg font-bold text-black ml-8 "
                >
                    READ MORE
                </motion.button>

            </motion.div>

        </div>
    );
}

export default About;