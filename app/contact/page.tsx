"use client";

import { motion } from "framer-motion";
import { BsArrowRight, BsEnvelope, BsTelephone, BsGithub } from "react-icons/bs";
import { HiOutlineLocationMarker } from "react-icons/hi";

import { fadeIn } from "@/variants";

const contactInfo = [
  {
    icon: BsEnvelope,
    label: "Email",
    value: "praveenjella2025@gmail.com",
    href: "mailto:praveenjella2025@gmail.com",
  },
  {
    icon: BsTelephone,
    label: "Phone",
    value: "+91 9502348708",
    href: "tel:+919502348708",
  },
  {
    icon: BsGithub,
    label: "GitHub",
    value: "github.com/praveenjella01",
    href: "https://github.com/praveenjella01",
  },
  {
    icon: HiOutlineLocationMarker,
    label: "Location",
    value: "Hyderabad, Telangana, India",
    href: null,
  },
];

const Contact = () => {
  return (
    <div className="h-full bg-primary/30 overflow-y-auto">
      <div className="container mx-auto py-32 text-center xl:text-left flex items-center justify-center h-full">
        <div className="flex flex-col w-full max-w-175">
          <motion.h2
            variants={fadeIn("up", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="h2 text-center mb-4"
          >
            Let&apos;s <span className="text-accent">connect.</span>
          </motion.h2>

          <motion.p
            variants={fadeIn("up", 0.3)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="text-center text-white/60 mb-12"
          >
            I&apos;m open to collaboration, internship opportunities and project
            discussions. Feel free to reach out through any of the channels
            below.
          </motion.p>

          <motion.div
            variants={fadeIn("up", 0.4)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {contactInfo.map((item, i) => (
              <div
                key={i}
                className="bg-[rgba(65,47,123,0.15)] rounded-lg px-6 py-6 flex items-center gap-x-4 hover:bg-[rgba(89,65,169,0.15)] transition-all duration-300"
              >
                <div className="text-3xl text-accent">
                  <item.icon aria-hidden />
                </div>
                <div className="text-left">
                  <div className="text-xs uppercase tracking-widest text-white/40 mb-1">
                    {item.label}
                  </div>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noreferrer noopener" : undefined}
                      className="text-white hover:text-accent transition-colors duration-300 flex items-center gap-x-2 group"
                    >
                      {item.value}
                      <BsArrowRight
                        className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"
                        aria-hidden
                      />
                    </a>
                  ) : (
                    <span className="text-white">{item.value}</span>
                  )}
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            variants={fadeIn("up", 0.6)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="mt-10 text-center"
          >
            <a
              href="mailto:praveenjella2025@gmail.com"
              className="btn rounded-full border border-white/50 px-8 py-3 inline-flex items-center gap-x-2 transition-all duration-300 hover:border-accent group"
            >
              <span className="group-hover:text-accent transition-colors duration-300">
                Send me an email
              </span>
              <BsArrowRight
                className="group-hover:translate-x-1 group-hover:text-accent transition-all duration-300"
                aria-hidden
              />
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
