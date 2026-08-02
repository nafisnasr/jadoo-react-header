import React from "react";
import { assets } from "../assets/Assets";
import Navbar from "./Navbar";
import { FaPlay } from "react-icons/fa6";

function Header() {
  return (
    <>
      <header className="relative bg-white overflow-hidden">
        {/* Nav */}
        <Navbar />

        {/* Hero */}
        <div className="container mx-auto px-6 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 relative">
            {/* Text Box */}
            <div className="relative z-10 py-10 lg:py-20">
              <p className="text-orange-500 font-semibold tracking-wide text-sm mb-4">
                BEST DESTINATIONS AROUND THE WORLD
              </p>

              <h1 className="font-serif text-5xl lg:text-6xl leading-[1.15] text-[#0c1b3a] mb-6">
                Travel, enjoy
                <br />
                and live a new
                <br />
                and full life
              </h1>

              <p className="text-gray-500 text-sm leading-relaxed max-w-md mb-8">
                Built Wicket longer admire do barton vanity itself do in it.
                Preferred to sportsmen it engrossed listening. Park gate sell
                they west hard for the.
              </p>

              <div className="flex items-center gap-4">
                <button className="bg-amber-500 hover:bg-amber-600 text-white font-medium px-7 py-3 rounded-md transition">
                  Find out more
                </button>

                <button className="flex items-center gap-3 group">
                  <span className="w-10 h-10 flex items-center justify-center rounded-full bg-orange-400 text-white">
                    <FaPlay />
                  </span>
                  <span className="text-sm text-gray-700 group-hover:text-black">
                    Play Demo
                  </span>
                </button>
              </div>
            </div>

            {/* Image Box */}
            <div className="relative flex justify-center lg:justify-center">
              {/* دایره پس‌زمینه رنگی */}
              <div className="absolute top-1/2 -translate-y-1/2 right-0 w-[500px] h-[500px] bg-[#fbe8d3] rounded-full -z-10 hidden lg:block" />

              <img
                src={assets.header_img}
                alt="Traveler"
                className="relative z-10 w-full max-w-lg lg:max-w-2xl object-contain lg:-mr-10"
              />
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
