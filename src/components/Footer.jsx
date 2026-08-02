import { assets } from "../assets/Assets";

function Footer() {
  return (
    <>
      <footer className="px-6 lg:px-16 pb-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-10 pb-14">
            {/* logo and explanation */}
            <div className="col-span-2 lg:col-span-2">
              <h3 className="text-2xl font-bold text-[#0c1b3a] mb-3">Jadoo.</h3>
              <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
                Book your trip in minute, get full Control for much longer.
              </p>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-semibold text-[#0c1b3a] mb-4">Company</h4>
              <ul className="space-y-3 text-sm text-gray-500">
                <li className="hover:text-gray-800 cursor-pointer">About</li>
                <li className="hover:text-gray-800 cursor-pointer">Careers</li>
                <li className="hover:text-gray-800 cursor-pointer">Mobile</li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-[#0c1b3a] mb-4">Contact</h4>
              <ul className="space-y-3 text-sm text-gray-500">
                <li className="hover:text-gray-800 cursor-pointer">Help/FAQ</li>
                <li className="hover:text-gray-800 cursor-pointer">Press</li>
                <li className="hover:text-gray-800 cursor-pointer">
                  Affilates
                </li>
              </ul>
            </div>

            {/* More + Social + App */}
            <div>
              <h4 className="font-semibold text-[#0c1b3a] mb-4">More</h4>
              <ul className="space-y-3 text-sm text-gray-500 mb-6">
                <li className="hover:text-gray-800 cursor-pointer">
                  Airlinefees
                </li>
                <li className="hover:text-gray-800 cursor-pointer">Airline</li>
                <li className="hover:text-gray-800 cursor-pointer">
                  Low fare tips
                </li>
              </ul>

              <div className="flex items-center gap-3 mb-4">
                <a
                  href="#"
                  className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-sm hover:bg-gray-200"
                >
                  <img src={assets.facebookIcon} alt="facebook-icon" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-full bg-gradient-to-tr from-pink-400 to-purple-500 flex items-center justify-center text-sm text-white"
                >
                  <img src={assets.instagramIcon} alt="instagram-icon" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-sm hover:bg-gray-200"
                >
                  <img src={assets.twitterIcon} alt="twitter-icon" />
                </a>
              </div>

              <p className="text-sm font-semibold text-[#0c1b3a] mb-3">
                Discover our app
              </p>
              <div className="flex gap-2">
                <a
                  href="#"
                  className="bg-black text-white rounded-md px-3 py-1.5 flex flex-col items-start leading-tight"
                >
                  <span className="text-[9px]">Get it on</span>
                  <span className="font-semibold text-xs">Google Play</span>
                </a>
                <a
                  href="#"
                  className="bg-black text-white rounded-md px-3 py-1.5 flex flex-col items-start leading-tight"
                >
                  <span className="text-[9px]">Available on</span>
                  <span className="font-semibold text-xs">App Store</span>
                </a>
              </div>
            </div>
          </div>

          {/* bottom line */}
          <div className="border-t border-gray-100 pt-6 text-center text-sm text-gray-400">
            All rights reserved@jadoo.co
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
