"use client";

import Image from "next/image";
import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";
import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";

const workSlides = {
  slides: [
    {
      images: [
        {
          title: "SkillKollab",
          path: "/thumb1.jpg",
          link: "https://skillkollab1.vercel.app",
        },
        {
          title: "Nexa Digital Studio",
          path: "/thumb2.jpg",
          link: "https://nexa-digital-studio-psi.vercel.app/",
        },
        {
          title: "Smart Water Tank Monitoring",
          path: "/thumb3.jpg",
          link: null,
        },
        {
          title: "Sign Bridge",
          path: "/thumb4.jpg",
          link: null,
        },
      ],
    },
  ],
};

const WorkSlider = () => {
  return (
    <Swiper
      spaceBetween={10}
      pagination={{
        clickable: true,
      }}
      modules={[Pagination]}
      className="h-70 sm:h-120"
    >
      {workSlides.slides.map((slide, i) => (
        <SwiperSlide key={i}>
          <div className="grid grid-cols-2 grid-rows-2 gap-4">
            {slide.images.map((image, imageI) => (
              <div
                className="relative rounded-lg overflow-hidden flex items-center justify-center group"
                key={imageI}
              >
                <div className="flex items-center justify-center relative overflow-hidden group">
                  <Image
                    src={image.path}
                    alt={image.title}
                    width={500}
                    height={300}
                  />

                  <div
                    className="absolute inset-0 bg-linear-to-l from-transparent via-[#e838cc] to-[#4a22bd] opacity-0 group-hover:opacity-80 transition-all duration-700"
                    aria-hidden
                  />

                  {/* Always visible project name at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 bg-black/60 px-3 py-2">
                    <div className="text-white text-[12px] font-semibold tracking-[0.1em] truncate">
                      {image.title}
                    </div>
                  </div>

                  {/* Hover: live link */}
                  <div className="absolute bottom-8 translate-y-full group-hover:-translate-y-2 transition-all duration-300">
                    {image.link && (
                      <Link
                        href={image.link}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="flex items-center gap-x-2 text-[13px] tracking-[0.2em]"
                      >
                        <div className="delay-100">LIVE</div>
                        <div className="translate-y-[500%] group-hover:translate-y-0 transition-all duration-300 delay-150">
                          PROJECT
                        </div>
                        <div className="text-xl translate-y-[500%] group-hover:translate-y-0 transition-all duration-300 delay-150">
                          <BsArrowRight aria-hidden />
                        </div>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default WorkSlider;
