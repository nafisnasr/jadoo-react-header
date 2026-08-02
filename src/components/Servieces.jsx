import React, { useState } from "react";
import { servicesData } from "../assets/Assets";
import Title from "./Title";

function Servieces() {
  return (
    <section className="relative py-20 px-6 lg:px-16 overflow-hidden">
      {/* plus patterns at the right */}
      <div className="absolute top-6 right-6 lg:right-16 grid grid-cols-5 gap-3 opacity-60 select-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <span
            key={i}
            className={`text-lg leading-none ${
              i === 0
                ? "text-orange-500"
                : i === 12
                  ? "text-indigo-600"
                  : "text-gray-300"
            }`}
          >
            +
          </span>
        ))}
      </div>

      {/* title */}
      <Title title="We Offer Best Services" subtitle="CATEGORY" />

      <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {servicesData.map((service) => (
          <div
            key={service.id}
            className={`relative flex flex-col items-center text-center px-6 py-8 rounded-2xl transition ${
              service.featured
                ? "bg-white shadow-2xl scale-105 z-10"
                : "bg-transparent"
            }`}
          >
            {/* orange background box */}
            {service.featured && (
              <div className="absolute -bottom-10 -left-6 w-16 h-20 bg-[#DF6951] rounded-tr-3xl -z-10" />
            )}

            {/* cards amber bg*/}
            <div className="relative w-16 h-16 flex items-center justify-center mb-6">
              <div className="absolute w-10 h-10 bg-amber-100 rounded-md translate-x-2 translate-y-2" />
              <span className="relative text-4xl z-10">
                <img src={service.icon} alt={service.title} />
              </span>
            </div>

            <h3 className="text-lg font-semibold text-[#0c1b3a] mb-3">
              {service.title}
            </h3>

            <p className="text-sm text-gray-500 leading-relaxed">
              {service.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Servieces;
