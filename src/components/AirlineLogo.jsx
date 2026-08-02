import React from "react";
import { airlines } from "../assets/Assets";

function AirlineLogo() {
  return (
    <section className="px-6 lg:px-16 py-14">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-8 opacity-70 grayscale">
        {airlines.map((item) => (
          <div
            key={item.id}
            className="text-lg font-bold tracking-tight"
          >
            <img src={item.src} alt={item.name} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default AirlineLogo;
