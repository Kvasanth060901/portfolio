import { Pothys, Web } from "../assets/ProjectSection/Project";
import { motion } from "framer-motion";

const MyProjects = () => {

  return (

    <div className="max-w-[100%] py-10 bg-[#24132c] space-y-8">

      {/* Heading */}
      <div className="text-center">

        <h1 className="text-white text-[28px] font-[600] relative inline-block group">

          My Projects

          <span
            className="absolute left-0 -bottom-2 h-[3px] w-full bg-[#ae4cdc]
            origin-left scale-x-0
            transition-transform duration-500
            group-hover:scale-x-100"
          ></span>

        </h1>

      </div>

      {/* Grid */}
      <div className="w-[90%] md:w-[85%] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Project 1 */}
        <motion.div
          initial={{
            opacity: 0,
            y: 80,
            filter: "blur(10px)",
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
          }}
          transition={{
            duration: 1,
          }}
          viewport={{ once: true }}

          className="overflow-hidden rounded-xl
          border border-[#3a2b43]
          bg-[#1d1025]
          hover:shadow-[0_0_25px_rgba(174,76,220,0.3)]
          transition-all duration-500"
        >

          {/* Image Zoom */}
          <div className="overflow-hidden">

            <img
              src={Web}
              alt="Commerce.img"
              className="rounded-t-xl
              w-full
              hover:scale-110
              transition-transform duration-700"
            />

          </div>

          {/* Content */}
          <div className="flex flex-col gap-3 px-8 py-6">

            <h2 className="text-white text-[22px] font-[700]">
              E-Commerce Website
            </h2>

            <p className="text-[#c2bbc6] text-[18px]">
              A Modern E-Commerce UI Built Website
            </p>

            <p className="text-[#c2bbc6] text-[18px]">
              Using React and Tailwind CSS
            </p>

            {/* Buttons */}
            <div className="flex flex-row flex-wrap gap-4 pt-2">

              <a
                href="https://ecommerceweb-beta-jade.vercel.app/"
                target="_blank"
                rel="noreferrer"
              >

                <button
                  className="text-white text-[18px] font-[600]
                  px-6 py-2 rounded-lg bg-[#ae4cdc]

                  hover:scale-105
                  hover:bg-[#9333ea]

                  transition-all duration-300"
                >
                  Live Demo
                </button>

              </a>

              <a
                href="https://github.com/Kvasanth060901/recall/tree/main/ReactVite"
                target="_blank"
                rel="noreferrer"
              >

                <button
                  className="flex items-center justify-center gap-2
                  text-white px-6 py-2 rounded-lg
                  border border-white
                  font-[600] text-[18px]

                  hover:bg-white
                  hover:text-black
                  transition-all duration-300"
                >

                  <svg
                    className="w-6 h-6"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >

                    <path
                      fillRule="evenodd"
                      d="M12.006 2a9.847 9.847 0 0 0-6.484 2.44
                      10.32 10.32 0 0 0-3.393 6.17
                      10.48 10.48 0 0 0 1.317 6.955
                      10.045 10.045 0 0 0 5.4 4.418
                      c.504.095.683-.223.683-.494
                      0-.245-.01-1.052-.014-1.908
                      -2.78.62-3.366-1.21-3.366-1.21
                      a2.711 2.711 0 0 0-1.11-1.5
                      c-.907-.637.07-.621.07-.621
                      .317.044.62.163.885.346
                      .266.183.487.426.647.71
                      .135.253.318.476.538.655
                      a2.079 2.079 0 0 0 2.37.196
                      c.045-.52.27-1.006.635-1.37
                      -2.219-.259-4.554-1.138-4.554-5.07
                      a4.022 4.022 0 0 1 1.031-2.75
                      3.77 3.77 0 0 1 .096-2.713
                      s.839-.275 2.749 1.05
                      a9.26 9.26 0 0 1 5.004 0
                      c1.906-1.325 2.74-1.05 2.74-1.05
                      .37.858.406 1.828.101 2.713
                      a4.017 4.017 0 0 1 1.029 2.75
                      c0 3.939-2.339 4.805-4.564 5.058
                      a2.471 2.471 0 0 1 .679 1.897
                      c0 1.372-.012 2.477-.012 2.814
                      0 .272.18.592.687.492
                      a10.05 10.05 0 0 0 5.388-4.421
                      10.473 10.473 0 0 0 1.313-6.948
                      10.32 10.32 0 0 0-3.39-6.165
                      A9.847 9.847 0 0 0 12.007 2Z"
                      clipRule="evenodd"
                    />

                  </svg>

                  Git Hub

                </button>

              </a>

            </div>

          </div>

        </motion.div>

        {/* Project 2 */}
        <motion.div
          initial={{
            opacity: 0,
            y: 80,
            filter: "blur(10px)",
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
          }}
          transition={{
            duration: 1,
          }}
          viewport={{ once: true }}

          className="overflow-hidden rounded-xl
          border border-[#3a2b43]
          bg-[#1d1025]
          hover:shadow-[0_0_25px_rgba(174,76,220,0.3)]
          transition-all duration-500"
        >

          {/* Image Zoom */}
          <div className="overflow-hidden">

            <img
              src={Pothys}
              alt="Pothys.img"
              className="rounded-t-xl
              w-full
              hover:scale-110
              transition-transform duration-700"
            />

          </div>

          {/* Content */}
          <div className="flex flex-col gap-3 px-8 py-6">

            <h2 className="text-white text-[22px] font-[700]">
              Pothys Clone Landing Page
            </h2>

            <p className="text-[#c2bbc6] text-[18px]">
              Responsive Pothys landing page clone
            </p>

            <p className="text-[#c2bbc6] text-[18px]">
              Built with HTML, JavaScript, and Tailwind CSS
            </p>

            {/* Buttons */}
            <div className="flex flex-row flex-wrap gap-4 pt-2">

              <a
                href="https://kvasanth060901.github.io/POTHYS/"
                target="_blank"
                rel="noreferrer"
              >

                <button
                  className="text-white text-[18px] font-[600]
                  px-6 py-2 rounded-lg bg-[#ae4cdc]

                  hover:scale-105
                  hover:bg-[#9333ea]

                  transition-all duration-300"
                >
                  Live Demo
                </button>

              </a>

              <a
                href="https://github.com/Kvasanth060901/POTHYS"
                target="_blank"
                rel="noreferrer"
              >

                <button
                  className="flex items-center justify-center gap-2
                  text-white px-6 py-2 rounded-lg
                  border border-white
                  font-[600] text-[18px]

                  hover:bg-white
                  hover:text-black
                  transition-all duration-300"
                >

                  <svg
                    className="w-6 h-6"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >

                    <path
                      fillRule="evenodd"
                      d="M12.006 2a9.847 9.847 0 0 0-6.484 2.44
                      10.32 10.32 0 0 0-3.393 6.17
                      10.48 10.48 0 0 0 1.317 6.955
                      10.045 10.045 0 0 0 5.4 4.418
                      c.504.095.683-.223.683-.494
                      0-.245-.01-1.052-.014-1.908
                      -2.78.62-3.366-1.21-3.366-1.21
                      a2.711 2.711 0 0 0-1.11-1.5
                      c-.907-.637.07-.621.07-.621
                      .317.044.62.163.885.346
                      .266.183.487.426.647.71
                      .135.253.318.476.538.655
                      a2.079 2.079 0 0 0 2.37.196
                      c.045-.52.27-1.006.635-1.37
                      -2.219-.259-4.554-1.138-4.554-5.07
                      a4.022 4.022 0 0 1 1.031-2.75
                      3.77 3.77 0 0 1 .096-2.713
                      s.839-.275 2.749 1.05
                      a9.26 9.26 0 0 1 5.004 0
                      c1.906-1.325 2.74-1.05 2.74-1.05
                      .37.858.406 1.828.101 2.713
                      a4.017 4.017 0 0 1 1.029 2.75
                      c0 3.939-2.339 4.805-4.564 5.058
                      a2.471 2.471 0 0 1 .679 1.897
                      c0 1.372-.012 2.477-.012 2.814
                      0 .272.18.592.687.492
                      a10.05 10.05 0 0 0 5.388-4.421
                      10.473 10.473 0 0 0 1.313-6.948
                      10.32 10.32 0 0 0-3.39-6.165
                      A9.847 9.847 0 0 0 12.007 2Z"
                      clipRule="evenodd"
                    />

                  </svg>

                  Git Hub

                </button>

              </a>

            </div>

          </div>

        </motion.div>

      </div>

    </div>
  );
};

export default MyProjects;