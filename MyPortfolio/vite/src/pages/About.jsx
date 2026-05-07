import { AboutImage } from "../assets/AboutISection/AboutImage";
import { motion } from "framer-motion";

const About = () => {

  return (

    <div className="max-w-[100%] py-14 bg-[#24132c] overflow-hidden">

      <div className="w-[90%] md:w-[85%] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        {/* LEFT IMAGE SECTION */}
        <motion.div
          initial={{
            opacity: 0,
            x: -120,
            rotate: -8,
            scale: 0.8,
            filter: "blur(10px)",
          }}
          whileInView={{
            opacity: 1,
            x: 0,
            rotate: 0,
            scale: 1,
            filter: "blur(0px)",
          }}
          transition={{
            duration: 1.2,
            ease: "easeOut",
          }}
          viewport={{ once: true }}

          className="flex justify-center"
        >

          <div
            className="relative group
            overflow-hidden rounded-2xl"
          >

            {/* Glow Effect */}
            <div
              className="absolute inset-0
              bg-[#ae4cdc]
              blur-3xl opacity-20
              group-hover:opacity-40
              transition-all duration-700"
            ></div>

            {/* Image */}
            <img
              src={AboutImage}
              alt="About.img"

              className="relative z-10
              w-[85%] md:w-full
              rounded-2xl

              hover:scale-105
              transition-all duration-700"
            />

          </div>

        </motion.div>

        {/* RIGHT CONTENT SECTION */}
        <motion.div
          initial={{
            opacity: 0,
            x: 120,
            filter: "blur(10px)",
          }}
          whileInView={{
            opacity: 1,
            x: 0,
            filter: "blur(0px)",
          }}
          transition={{
            duration: 1,
          }}
          viewport={{ once: true }}

          className="flex flex-col gap-6"
        >

          {/* HEADING */}
          <motion.h1
            initial={{
              opacity: 0,
              y: 50,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            viewport={{ once: true }}

            className="text-white text-[32px] font-[700]
            relative inline-block group"
          >

            About Me

            <span
              className="absolute left-0 -bottom-2
              h-[3px] w-full bg-[#ae4cdc]

              origin-left scale-x-0
              group-hover:scale-x-100

              transition-transform duration-500"
            ></span>

          </motion.h1>

          {/* DESCRIPTION */}
          <motion.h3
            initial={{
              opacity: 0,
              y: 50,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
              delay: 0.2,
            }}
            viewport={{ once: true }}

            className="text-[17px] leading-8
            text-[#c2bbc6] font-[500]"
          >

            I’m a Frontend Developer who enjoys crafting
            clean and modern user interfaces. I’m constantly
            learning and improving my skills to build better
            and faster web experiences.

          </motion.h3>

          {/* DETAILS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">

            {/* CARD 1 */}
            <motion.div
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.7,
                delay: 0.1,
              }}
              viewport={{ once: true }}

              className="flex items-center gap-4
              p-4 rounded-xl

              bg-[#1d1025]
              border border-[#3a2b43]

              hover:border-[#ae4cdc]
              hover:scale-105

              transition-all duration-500"
            >

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ae4cdc"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >

                <path d="M17.925 20.056a6 6 0 0 0-11.851.001" />
                <circle cx="12" cy="11" r="4" />
                <circle cx="12" cy="12" r="10" />

              </svg>

              <div className="flex flex-col">

                <h3 className="text-[16px] text-[#c2bbc6]">
                  Name:
                </h3>

                <h3 className="text-[16px] text-white font-[600]">
                  Vasantha Kumar
                </h3>

              </div>

            </motion.div>

            {/* CARD 2 */}
            <motion.div
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.7,
                delay: 0.2,
              }}
              viewport={{ once: true }}

              className="flex items-center gap-4
              p-4 rounded-xl

              bg-[#1d1025]
              border border-[#3a2b43]

              hover:border-[#ae4cdc]
              hover:scale-105

              transition-all duration-500"
            >

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ae4cdc"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >

                <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/>
                <rect x="2" y="4" width="20" height="16" rx="2"/>

              </svg>

              <div className="flex flex-col">

                <h3 className="text-[16px] text-[#c2bbc6]">
                  Email:
                </h3>

                <h3 className="text-[16px] text-white font-[600]">
                  vasanth1234580@gmail.com
                </h3>

              </div>

            </motion.div>

            {/* CARD 3 */}
            <motion.div
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.7,
                delay: 0.3,
              }}
              viewport={{ once: true }}

              className="flex items-center gap-4
              p-4 rounded-xl

              bg-[#1d1025]
              border border-[#3a2b43]

              hover:border-[#ae4cdc]
              hover:scale-105

              transition-all duration-500"
            >

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ae4cdc"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >

                <path d="M15 22a1 1 0 0 1-1-1v-4a1 1 0 0 1 .445-.832l3-2a1 1 0 0 1 1.11 0l3 2A1 1 0 0 1 22 17v4a1 1 0 0 1-1 1z"/>
                <path d="M18 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 .601.2"/>
                <path d="M18 22v-3"/>
                <circle cx="10" cy="10" r="3"/>

              </svg>

              <div className="flex flex-col">

                <h3 className="text-[16px] text-[#c2bbc6]">
                  Location:
                </h3>

                <h3 className="text-[16px] text-white font-[600]">
                  Chennai
                </h3>

              </div>

            </motion.div>

            {/* CARD 4 */}
            <motion.div
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.7,
                delay: 0.4,
              }}
              viewport={{ once: true }}

              className="flex items-center gap-4
              p-4 rounded-xl

              bg-[#1d1025]
              border border-[#3a2b43]

              hover:border-[#ae4cdc]
              hover:scale-105

              transition-all duration-500"
            >

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ae4cdc"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >

                <path d="M2 20h20"/>
                <path d="m9 10 2 2 4-4"/>
                <rect x="3" y="4" width="18" height="12" rx="2"/>

              </svg>

              <div className="flex flex-col">

                <h3 className="text-[16px] text-[#c2bbc6]">
                  Freelance:
                </h3>

                <h3 className="text-[16px] text-white font-[600]">
                  Available
                </h3>

              </div>

            </motion.div>

          </div>

        </motion.div>

      </div>

    </div>
  );
};

export default About;