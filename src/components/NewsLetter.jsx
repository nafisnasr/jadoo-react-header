import React from "react";
import { assets } from "../assets/Assets";

function NewsLetter() {
  return (
    <section className="px-6 lg:px-16 pb-20">
      <div className="relative max-w-6xl mx-auto rounded-[40px] bg-indigo-50/70 px-8 lg:px-20 py-16 overflow-hidden">
        {/* background circles */}
        <div className="absolute -left-10 top-0 w-64 h-64 border border-indigo-100 rounded-full" />
        <div className="absolute -left-24 -bottom-16 w-72 h-72 border border-indigo-100 rounded-full" />
        <div className="absolute -right-10 -bottom-10 w-56 h-56 border border-indigo-100 rounded-full" />

        {/* send blue bg button */}
        <div className="absolute top-8 right-8 w-14 h-14 rounded-full flex items-center justify-center text-white shadow-lg text-xl">
          <img src={assets.blueSendBtn} alt="" />
        </div>

        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-[#0c1b3a] leading-snug mb-10">
            Subscribe to get information, latest news and other interesting
            offers about Jadoo
          </h2>

          <form className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
            <div className="flex-1 flex items-center gap-2 bg-white rounded-full px-5 py-3 shadow-sm">
              <span className="text-gray-400">@</span>
              <input
                type="email"
                placeholder="Your email"
                className="w-full outline-none text-sm text-gray-700 bg-transparent"
              />
            </div>
            <button
              type="submit"
              className="bg-orange-400 hover:bg-orange-500 text-white font-medium px-8 py-3 rounded-full transition whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* right bottom + patterns */}
        <div className="absolute bottom-6 right-6 grid grid-cols-4 gap-3 opacity-60 select-none">
          {Array.from({ length: 16 }).map((_, i) => (
            <span
              key={i}
              className={`text-lg leading-none ${
                i === 3
                  ? "text-orange-500"
                  : i === 9
                    ? "text-indigo-600"
                    : "text-gray-300"
              }`}
            >
              +
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default NewsLetter;
