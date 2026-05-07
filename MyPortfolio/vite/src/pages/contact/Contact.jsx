import { G } from "../../assets/ContactSection/ContactImage";
import { Gi } from "../../assets/ContactSection/ContactImage";
import { Li } from "../../assets/ContactSection/ContactImage";
import { In } from "../../assets/ContactSection/ContactImage";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { motion } from "framer-motion";

const Contact = () => {

  const schema = z.object({
    name: z.string().min(1, { message: "Enter Your Name..." }),

    email: z
      .string()
      .email({ message: "Enter Valid Email..." }),

    Message: z
      .string()
      .min(5, { message: "Enter your Message..." }),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const ONSUBMIT = (data) => {

    const phoneNumber = "917397265693";

    const message = `Hello Vasantha 👋

Name: ${data.name}
Email: ${data.email}
Message: ${data.Message}`;

    const encodedMessage = encodeURIComponent(message);

    const url = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.open(url, "_blank");
  };

  return (

    <motion.div
      className="max-w-[100%] py-10 bg-[#24132c] space-y-8"
      initial={{
        opacity: 0,
        filter: "blur(10px)",
        y: 80,
      }}
      whileInView={{
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
      }}
      transition={{
        duration: 1,
        ease: "easeOut",
      }}
      viewport={{ once: true }}
    >

      {/* Heading */}
      <div className="text-center">

        <h1 className="text-white text-[28px] font-[600] relative inline-block group">
          Contact Me

          <span
            className="absolute left-0 -bottom-2 h-[3px] w-full bg-[#ae4cdc]
            origin-left scale-x-0
            transition-transform duration-500
            group-hover:scale-x-100"
          ></span>

        </h1>

      </div>

      {/* Grid */}
      <div className="w-[90%] md:w-[85%] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* Left Side */}
        <motion.div
          initial={{
            opacity: 0,
            x: -100,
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
          className="flex flex-col gap-4"
        >

          <h2 className="text-[#c2bbc6] text-[18px] font-[600]">
            Have a project in mind or want to work together?
          </h2>

          <h2 className="text-[#c2bbc6] text-[18px] font-[600]">
            Feel free to reach out. I’d love to hear from you!
          </h2>

          <h2 className="text-[#c2bbc6] text-[18px] font-[600]">
            I’m always open to discussing new projects,
            creative ideas, or opportunities to be part
            of your vision.
          </h2>

          <h2 className="text-[#c2bbc6] text-[18px] font-[600]">
            Whether you need a website or want to collaborate,
            feel free to contact me.
          </h2>

          {/* Social Icons */}
          <div className="flex items-center gap-4 pt-4">

            <a href="mailto:vasanth1234580@gmail.com">
              <img
                src={G}
                alt="Gmail"
                className="w-10 h-10 hover:scale-110 transition-all duration-300"
              />
            </a>

            <a
              href="https://github.com/Kvasanth060901"
              target="_blank"
              rel="noreferrer"
            >
              <img
                src={Gi}
                alt="GitHub"
                className="w-10 h-10 hover:scale-110 transition-all duration-300"
              />
            </a>

            <a
              href="https://www.instagram.com/__vasanth_kd_official_/"
              target="_blank"
              rel="noreferrer"
            >
              <img
                src={In}
                alt="Instagram"
                className="w-10 h-10 hover:scale-110 transition-all duration-300"
              />
            </a>

            <a
              href="https://www.linkedin.com/in/vasantha-kumar-k-a37070399/"
              target="_blank"
              rel="noreferrer"
            >
              <img
                src={Li}
                alt="LinkedIn"
                className="w-10 h-10 hover:scale-110 transition-all duration-300"
              />
            </a>

          </div>

        </motion.div>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit(ONSUBMIT)}
          initial={{
            opacity: 0,
            x: 100,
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
          className="flex flex-col gap-4"
        >

          {/* Inputs */}
          <div className="flex flex-col md:flex-row gap-4">

            {/* Name */}
            <div className="w-full">

              <input
                className="w-full text-white placeholder:text-[#c2bbc6]
                pl-2 px-6 rounded-lg outline-none border py-3
                bg-transparent border-[#c2bbc6]
                focus:border-[#9535E8]
                focus:ring-2 focus:ring-[#9535E8]
                transition-all duration-300"

                type="text"
                placeholder="Your Name"
                {...register("name")}
              />

              {errors.name?.message && (
                <p className="text-sm text-white font-[500] mt-1">
                  {errors.name?.message}
                </p>
              )}

            </div>

            {/* Email */}
            <div className="w-full">

              <input
                className="w-full text-white placeholder:text-[#c2bbc6]
                pl-2 px-6 rounded-lg outline-none border py-3
                bg-transparent border-[#c2bbc6]
                focus:border-[#9535E8]
                focus:ring-2 focus:ring-[#9535E8]
                transition-all duration-300"

                type="text"
                placeholder="Your Email"
                {...register("email")}
              />

              {errors.email?.message && (
                <p className="text-sm text-white font-[500] mt-1">
                  {errors.email?.message}
                </p>
              )}

            </div>

          </div>

          {/* Textarea */}
          <div>

            <textarea
              className="w-full h-32 resize-none
              text-white placeholder:text-[#c2bbc6]
              p-3 rounded-lg outline-none border
              bg-transparent border-[#c2bbc6]

              focus:border-[#9535E8]
              focus:ring-2 focus:ring-[#9535E8]

              transition-all duration-300"

              placeholder="Your Message"
              {...register("Message")}
            ></textarea>

            {errors.Message?.message && (
              <p className="text-sm text-white font-[500] mt-1">
                {errors.Message?.message}
              </p>
            )}

          </div>

          {/* Button */}
          <div>

            <button
              type="submit"
              className="text-white bg-[#AE4CDD]
              py-3 px-6 rounded-lg
              text-[18px] font-[600]

              hover:scale-105
              hover:bg-[#9333ea]

              transition-all duration-300"
            >
              Send Message
            </button>

          </div>

        </motion.form>

      </div>

    </motion.div>
  );
};

export default Contact;