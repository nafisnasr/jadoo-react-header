import React from "react";
import { assets } from "../assets/assets";
import { useClerk } from "@clerk/react";

function Navbar() {
  const { openSignIn } = useClerk();
  const { openSignUp } = useClerk();
  return (
    <nav className="relative z-10 flex items-center justify-between px-6 lg:px-16 py-6">
      <div className="text-2xl font-bold">
        <img src={assets.logo} alt="header-logo" />
      </div>

      <ul className="hidden lg:flex items-center gap-8 text-sm text-gray-700">
        <li className="hover:text-black cursor-pointer">Desitnations</li>
        <li className="hover:text-black cursor-pointer">Hotels</li>
        <li className="hover:text-black cursor-pointer">Flights</li>
        <li className="hover:text-black cursor-pointer">Bookings</li>
      </ul>

      <div className="hidden lg:flex items-center gap-4">
        <button
          onClick={openSignIn}
          className="text-sm text-gray-700 cursor-pointer"
        >
          Login
        </button>
        <button
          onClick={openSignUp}
          className="border border-gray-300 rounded-full px-5 py-2 text-sm hover:bg-gray-50"
        >
          Sign up
        </button>
        <div className="flex items-center gap-1 text-sm text-gray-700 cursor-pointer">
          EN <span className="text-xs">▾</span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
