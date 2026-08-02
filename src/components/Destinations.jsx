import React from "react";
import Title from "./Title";
import { destinationsData } from "../assets/Assets";

function Destinations() {
  return (
    <section className="relative py-20 px-6 lg:px-16 overflow-hidden">
      {/* pattern bg*/}
      <svg
        className="absolute right-0 top-1/2 -translate-y-1/2 w-40 h-72 text-gray-300 hidden lg:block"
        viewBox="0 0 160 300"
        fill="none"
      >
        <path
          d="M140 20 C170 20 170 60 140 60 C110 60 110 20 140 20"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        {Array.from({ length: 8 }).map((_, i) => (
          <path
            key={i}
            d={`M140 ${40 + i * 30} C170 ${40 + i * 30} 170 ${80 + i * 30} 140 ${80 + i * 30}`}
            stroke="currentColor"
            strokeWidth="1.5"
          />
        ))}
      </svg>
      {/* title section */}
      <Title title="Top Destinations" subtitle="Top Selling" />
      <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {destinationsData.map((dest, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-lg overflow-hidden transition hover:-translate-y-1 hover:shadow-xl"
          >
            {/* تصویر */}
            <div className="h-64 overflow-hidden">
              <img
                src={dest.img}
                alt={dest.city}
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* اطلاعات */}
            <div className="px-5 py-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-[#0c1b3a]">
                  {dest.city}
                </h3>
                <span className="text-[#0c1b3a] font-semibold">
                  {dest.price}
                </span>
              </div>

              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 2a1 1 0 01.894.553l7 14A1 1 0 0117 18H3a1 1 0 01-.894-1.447l7-14A1 1 0 0110 2z" />
                </svg>
                <span>{dest.duration}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Destinations;
