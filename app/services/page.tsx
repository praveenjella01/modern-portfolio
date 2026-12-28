"use client";

import { motion } from "framer-motion";
import { Code2, Lightbulb, CloudUpload, Cpu } from "lucide-react";

import Circles from "@/components/Circles";
import { fadeIn } from "@/variants";

const cards = [
  {
    number: "01",
    icon: Code2,
    title: "Full Stack Development",
    description:
      "I build responsive, user-friendly web applications using React, JavaScript, HTML and CSS, with an interest in scalable backend technologies and APIs.",
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "Real-World Problem Solving",
    description:
      "I turn everyday challenges into practical technology solutions — from student collaboration platforms to smart water monitoring systems.",
  },
  {
    number: "03",
    icon: CloudUpload,
    title: "Cloud & Deployment",
    description:
      "I bring websites online using GitHub and Vercel while continuously learning AWS, cloud infrastructure and modern deployment practices.",
  },
  {
    number: "04",
    icon: Cpu,
    title: "IoT & Emerging Technology",
    description:
      "I explore how software connects with the physical world through sensors, NodeMCU, automation and smart monitoring systems.",
  },
];

const Services = () => {
  return (
    <div className="min-h-screen bg-primary/30 py-24 xl:py-32 overflow-y-auto">
      <Circles />
      <div className="container mx-auto relative z-10">

        {/* Heading */}
        <motion.div
          variants={fadeIn("up", 0.2)}
          initial="hidden"
          animate="show"
          exit="hidden"
          className="text-center mb-4"
        >
          <h2 className="text-[32px] md:text-[52px] font-semibold leading-tight mb-4">
            Turning Ideas Into{" "}
            <span
              className="text-accent relative inline-block"
              style={{
                background: "linear-gradient(90deg, #f13024, #ff6b5b)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Digital Reality.
              <span
                className="absolute -bottom-1 left-0 w-full h-[2px] rounded-full"
                style={{
                  background: "linear-gradient(90deg, #f13024, transparent)",
                  boxShadow: "0 0 8px #f13024aa",
                }}
              />
            </span>
          </h2>
        </motion.div>

        {/* Description */}
        <motion.p
          variants={fadeIn("up", 0.3)}
          initial="hidden"
          animate="show"
          exit="hidden"
          className="text-center max-w-2xl mx-auto text-white/60 mb-14 text-base leading-relaxed"
        >
          I build modern web experiences, intelligent collaboration platforms
          and real-world IoT solutions. From the first line of code to live
          deployment, I transform ideas into technology that makes a difference.
        </motion.p>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={card.number}
              variants={fadeIn("up", 0.2 + i * 0.1)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="relative group rounded-2xl p-6 flex flex-col gap-4 cursor-default overflow-hidden transition-all duration-300 hover:-translate-y-2"
              style={{
                background: "rgba(65,47,123,0.12)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              {/* Gradient border on hover */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(241,48,36,0.25), rgba(89,65,169,0.15))",
                  border: "1px solid rgba(241,48,36,0.4)",
                }}
              />

              {/* Background number */}
              <span
                className="absolute top-3 right-4 text-[64px] font-black leading-none select-none pointer-events-none"
                style={{ color: "rgba(241,48,36,0.07)" }}
              >
                {card.number}
              </span>

              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "rgba(241,48,36,0.12)" }}
              >
                <card.icon
                  size={22}
                  className="text-accent"
                  aria-hidden
                />
              </div>

              {/* Number label */}
              <span className="text-xs font-semibold tracking-[0.2em] text-accent/70 uppercase">
                {card.number}
              </span>

              {/* Title */}
              <h3 className="text-white font-semibold text-lg leading-snug">
                {card.title}
              </h3>

              {/* Description */}
              <p className="text-white/55 text-sm leading-relaxed flex-1">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom statement */}
        <motion.p
          variants={fadeIn("up", 0.7)}
          initial="hidden"
          animate="show"
          exit="hidden"
          className="text-center mt-14 text-white/50 text-base tracking-wide"
        >
          Curious by nature. A developer by choice.{" "}
          <span className="text-accent font-semibold">Always building.</span>
        </motion.p>
      </div>
    </div>
  );
};

export default Services;
