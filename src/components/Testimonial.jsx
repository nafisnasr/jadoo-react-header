import { assets } from "../assets/Assets";

function Testimonials() {
  return (
    <section className="px-6 lg:px-16 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">
        {/* ستون چپ */}
        <div>
          <p className="text-orange-500 tracking-widest text-sm font-semibold mb-3">
            TESTIMONIALS
          </p>
          <h2 className="font-serif text-4xl lg:text-[2.6rem] leading-tight text-[#0c1b3a] font-bold mb-10">
            What People Say
            <br />
            About Us.
          </h2>

          {/* داتس ناوبری */}
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0c1b3a]" />
            <span className="w-2.5 h-2.5 rounded-full bg-gray-200" />
            <span className="w-2.5 h-2.5 rounded-full bg-gray-200" />
          </div>
        </div>

        {/* ستون راست */}
        <div className="relative pt-10">
          {/* کارت پشتی (Chris Thomas) */}
          <div className="absolute top-24 left-6 right-0 bg-white/60 backdrop-blur-sm rounded-2xl shadow-md p-6 pt-14">
            <p className="font-semibold text-[#0c1b3a]">Chris Thomas</p>
            <p className="text-sm text-gray-400">CEO of Red Button</p>
          </div>

          {/* کارت اصلی (Mike Taylor) */}
          <div className="relative bg-white rounded-2xl shadow-xl p-8 pt-6 max-w-md">
            {/* آواتار شناور بالای کارت */}
            <img
              src={assets.mikeAvatar}
              alt="Mike taylor"
              className="w-16 h-16 rounded-full object-cover absolute -top-8 left-6 ring-4 ring-white"
            />

            <div className="pt-10">
              <p className="text-gray-600 leading-relaxed mb-6">
                "On the Windows talking painted pasture yet its express
                parties use. Sure last upon he same as knew next. Of
                believed or diverted no."
              </p>
              <p className="font-semibold text-[#0c1b3a]">Mike taylor</p>
              <p className="text-sm text-gray-400">Lahore, Pakistan</p>
            </div>
          </div>

          {/* فلش‌های بالا/پایین */}
          <div className="absolute top-1/2 -translate-y-1/2 -right-2 lg:right-6 flex flex-col gap-6 text-gray-300">
            <button className="hover:text-gray-600 transition">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  d="M5 15l7-7 7 7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button className="hover:text-gray-600 transition">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  d="M19 9l-7 7-7-7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
