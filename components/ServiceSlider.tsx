"use client";

import {
  RxDesktop,
  RxRocket,
  RxArrowTopRight,
  RxCode,
} from "react-icons/rx";
import { MdSecurity, MdCloud } from "react-icons/md";
import type { IconType } from "react-icons";
import { FreeMode, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";

const serviceData: {
  Icon: IconType;
  title: string;
  description: string;
}[] = [
  {
    Icon: RxDesktop,
    title: "Frontend Development",
    description:
      "Building responsive, accessible UIs with HTML, CSS, React and Vite — clean interfaces that work on any screen.",
  },
  {
    Icon: RxCode,
    title: "Full Stack Projects",
    description:
      "Developing end-to-end web applications using JavaScript, React and backend APIs, deployed on Vercel.",
  },
  {
    Icon: RxRocket,
    title: "IoT Systems",
    description:
      "Designing hardware-integrated projects using NodeMCU ESP8266, ultrasonic sensors and mobile notifications.",
  },
  {
    Icon: MdCloud,
    title: "Cloud Computing",
    description:
      "Applying AWS fundamentals — compute, storage and networking — to build and deploy scalable cloud solutions.",
  },
  {
    Icon: MdSecurity,
    title: "Cybersecurity",
    description:
      "Understanding security fundamentals: threat modelling, secure coding practices and network defence basics.",
  },
];

const ServiceSlider = () => {
  return (
    <Swiper
      breakpoints={{
        320: {
          slidesPerView: 1,
          spaceBetween: 15,
        },
        640: {
          slidesPerView: 3,
          spaceBetween: 15,
        },
      }}
      pagination={{
        clickable: true,
      }}
      modules={[FreeMode, Pagination]}
      freeMode
      className="h-60 sm:h-85"
    >
      {serviceData.map((item, i) => (
        <SwiperSlide key={i}>
          <div className="bg-[rgba(65,47,123,0.15)] h-max rounded-lg px-6 py-8 flex sm:flex-col gap-x-6 sm:gap-x-0 group cursor-pointer hover:bg-[rgba(89,65,169,0.15)] transition-all duration-300">
            <div className="text-4xl text-accent mb-4">
              <item.Icon aria-hidden />
            </div>

            <div className="mb-8">
              <div className="mb-2 text-lg">{item.title}</div>
              <p className="max-w-87.5 leading-normal">{item.description}</p>
            </div>

            <div className="text-3xl">
              <RxArrowTopRight
                className="group-hover:rotate-45 group-hover:text-accent transition-all duration-300"
                aria-hidden
              />
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default ServiceSlider;
