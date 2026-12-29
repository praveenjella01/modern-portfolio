"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  FaCss3,
  FaHtml5,
  FaJs,
  FaReact,
  FaPython,
  FaJava,
  FaGitAlt,
  FaGithub,
  FaLinux,
} from "react-icons/fa";
import { SiC, SiVite, SiVercel } from "react-icons/si";
import type { IconType } from "react-icons";

import Avatar from "@/components/Avatar";
import Circles from "@/components/Circles";
import { fadeIn } from "@/variants";

type AboutInfoItem = {
  title: string;
  stage?: string;
  icons?: { Icon: IconType; name: string }[];
};

type AboutDataItem = {
  title: string;
  info: AboutInfoItem[];
};

const aboutData: AboutDataItem[] = [
  {
    title: "skills",
    info: [
      {
        title: "Programming Languages",
        icons: [
          { Icon: SiC, name: "C" },
          { Icon: FaPython, name: "Python" },
          { Icon: FaJava, name: "Java" },
          { Icon: FaJs, name: "JavaScript" },
        ],
      },
      {
        title: "Frontend Development",
        icons: [
          { Icon: FaHtml5, name: "HTML5" },
          { Icon: FaCss3, name: "CSS3" },
          { Icon: FaReact, name: "React" },
          { Icon: SiVite, name: "Vite" },
        ],
      },
      {
        title: "Tools & Platforms",
        icons: [
          { Icon: FaGitAlt, name: "Git" },
          { Icon: FaGithub, name: "GitHub" },
          { Icon: SiVercel, name: "Vercel" },
          { Icon: FaLinux, name: "Linux" },
        ],
      },
    ],
  },
  {
    title: "experience",
    info: [
      {
        title: "AWS Fundamentals",
        stage: "Cloud Computing",
      },
      {
        title: "Cybersecurity Fundamentals",
        stage: "Security",
      },
      {
        title: "IoT Development",
        stage: "Embedded Systems",
      },
    ],
  },
  {
    title: "projects",
    info: [
      {
        title: "SkillKollab — Student Collaboration Platform",
        stage: "Live",
      },
      {
        title: "Nexa Digital Studio — Agency Website",
        stage: "Live",
      },
      {
        title: "Smart Water Tank Monitoring — IoT Project",
        stage: "Hardware",
      },
      {
        title: "Sign Bridge — Sign Language Prototype",
        stage: "Python / OpenCV",
      },
    ],
  },
  {
    title: "education",
    info: [
      {
        title: "B.Tech CSE — HITM, Hyderabad",
        stage: "Graduate on 2028",
      },
      {
        title: "Telangana, India",
        stage: "Hyderabad",
      },
    ],
  },
];

const About = () => {
  const [index, setIndex] = useState(0);

  return (
    <div className="h-full bg-primary/30 py-32 text-center xl:text-left">
      <Circles />

      <motion.div
        variants={fadeIn("right", 0.2)}
        initial="hidden"
        animate="show"
        exit="hidden"
        className="hidden xl:flex absolute bottom-0 -left-92.5 opacity-30 z-0"
      >
        <Avatar />
      </motion.div>

      <div className="container mx-auto h-full flex flex-col items-center xl:flex-row gap-x-6 relative z-10">
        <div className="flex-1 flex flex-col justify-center">
          <motion.h2
            variants={fadeIn("right", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="h2"
          >
            Building ideas into{" "}
            <span className="text-accent">digital reality.</span>
          </motion.h2>
          <motion.p
            variants={fadeIn("right", 0.4)}
            initial="hidden"
            animate="show"
            className="max-w-125 mx-auto xl:mx-0 mb-6 xl:mb-12 px-2 xl:px-0"
          >
            I&apos;m a B.Tech CSE student at HITM, Hyderabad, with a passion
            for full stack development, cloud technologies, and IoT. I love
            turning ideas into real, working products — from web apps to
            hardware-integrated systems.
          </motion.p>

          <motion.div
            variants={fadeIn("right", 0.6)}
            initial="hidden"
            animate="show"
            className="hidden md:flex md:max-w-xl xl:max-w-none mx-auto xl:mx-0 mb-8"
          >
            <div className="flex flex-1 xl:gap-x-6">
              <div className="relative flex-1 after:w-px after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  4
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-25">
                  Projects built.
                </div>
              </div>

              <div className="relative flex-1 after:w-px after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  4+
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-25">
                  Tech stacks.
                </div>
              </div>

              <div className="relative flex-1 after:w-px after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  3
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-25">
                  Cloud & IoT domains.
                </div>
              </div>

              <div className="relative flex-1">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  CSE
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-25">
                  B.Tech student.
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          variants={fadeIn("left", 0.4)}
          initial="hidden"
          animate="show"
          exit="hidden"
          className="flex flex-col w-full xl:max-w-[48%] h-120"
        >
          <div className="flex gap-x-4 xl:gap-x-8 mx-auto xl:mx-0 mb-4">
            {aboutData.map((item, itemI) => (
              <div
                key={itemI}
                className={`${
                  index === itemI &&
                  "text-accent after:w-full after:bg-accent after:transition-all after:duration-300"
                } cursor-pointer capitalize xl:text-lg relative after:w-8 after:h-0.5 after:bg-white after:absolute after:-bottom-1 after:left-0`}
                onClick={() => setIndex(itemI)}
              >
                {item.title}
              </div>
            ))}
          </div>

          <div className="py-2 xl:py-6 flex flex-col gap-y-2 xl:gap-y-4 items-center xl:items-start">
            {aboutData[index].info.map((item, itemI) => (
              <div
                key={itemI}
                className="flex-1 flex flex-col md:flex-row max-w-max gap-x-2 items-center text-center text-white/60"
              >
                <div className="font-light mb-2 md:mb-0">{item.title}</div>
                <div className="hidden md:flex">-</div>
                <div>{item.stage}</div>

                <div className="flex gap-x-4 flex-wrap justify-center xl:justify-start">
                  {item.icons?.map(({ Icon, name }, iconI) => (
                    <div key={iconI} className="flex flex-col items-center gap-y-1">
                      <div className="text-2xl text-white">
                        <Icon />
                      </div>
                      <span className="text-[9px] text-white/50 uppercase tracking-wide">
                        {name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
