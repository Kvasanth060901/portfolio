import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import {
  Bootstrap,
  Css,
  Html,
  Js,
  Reactjs,
  Tailwind,
} from "../assets/SkillSection/Skill";

const Skills = () => {

  const skills = [
    { name: "HTML", value: 90, img: Html },
    { name: "CSS", value: 85, img: Css },
    { name: "TAILWIND", value: 90, img: Tailwind },
    { name: "JAVASCRIPT", value: 80, img: Js },
    { name: "REACT", value: 90, img: Reactjs },
    { name: "BOOTSTRAP", value: 80, img: Bootstrap },
  ];

  const [progress, setProgress] = useState(skills.map(() => 0));
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (started) {
      const timer = setTimeout(() => {
        setProgress(skills.map((s) => s.value));
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [started]);

  return (

    <motion.div
      className="max-w-[100%] py-10 bg-[#24132c] space-y-8"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      onViewportEnter={() => setStarted(true)}
    >

      {/* Heading */}
      <div className="text-center">
        <h1 className="text-white text-[28px] font-[600] relative inline-block group">
          My Skills

          <span
            className="absolute left-0 -bottom-2 h-[3px] w-full bg-[#ae4cdc]
            origin-left scale-x-0
            transition-transform duration-500
            group-hover:scale-x-100"
          ></span>

        </h1>
      </div>

      {/* Grid */}
      <div className="w-[90%] md:w-[85%] mx-auto grid grid-cols-2 md:grid-cols-6 gap-6">

        {skills.map((skill, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center gap-2 border border-[#c2bbc6] p-6 rounded-lg hover:scale-105 transition-all duration-300"
          >

            {/* Image */}
            <img
              src={skill.img}
              alt={skill.name}
              className="w-[40%]"
            />

            {/* Skill Name */}
            <h1 className="text-[18px] font-[500] text-white">
              {skill.name}
            </h1>

            {/* Percentage */}
            <h1 className="text-[16px] font-[500] text-[#ae4cdc]">
              {progress[index]}%
            </h1>

            {/* Progress Bar */}
            <div className="w-full h-[6px] bg-[#1e293b] rounded-full overflow-hidden mt-2">

              <div
                className="h-full bg-[#ae4cdc] rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${progress[index]}%` }}
              ></div>

            </div>

          </motion.div>

        ))}

      </div>

    </motion.div>
  );
};

export default Skills;