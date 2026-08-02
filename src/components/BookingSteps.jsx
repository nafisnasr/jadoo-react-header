import { assets, steps } from "../assets/Assets";

function BookingSteps() {
  return (
    <section className="px-6 lg:px-16 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
        {/* text col */}
        <div>
          <p className="text-orange-500 font-semibold text-sm mb-3">
            Easy and Fast
          </p>
          <h2 className="font-serif text-4xl lg:text-[2.6rem] leading-tight text-[#0c1b3a] font-bold mb-10">
            Book Your Next Trip
            <br />
            In 3 Easy Steps
          </h2>

          <div className="space-y-8">
            {steps.map((step) => (
              <div key={step.id} className="flex gap-4">
                <div
                  className={`w-11 h-11 shrink-0 rounded-xl ${step.bg} flex items-center justify-center text-lg text-white`}
                >
                  <img src={step.icon} alt={step.title} />
                </div>
                <div>
                  <h3 className="font-semibold text-[#0c1b3a] mb-1">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed max-w-sm">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* right card col */}
        <div className="relative flex justify-center lg:justify-end">
          {/* blue bg glow*/}
          <div className="absolute -top-10 right-10 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-60 -z-10" />

          {/* main card */}
          <div className="relative bg-white rounded-2xl shadow-xl p-4 w-full max-w-sm">
            <div className="rounded-xl overflow-hidden h-40 mb-4">
              <img
                src={assets.greece}
                alt="Trip to Greece"
                className="w-full h-full object-cover"
              />
            </div>

            <h3 className="font-semibold text-[#0c1b3a] mb-1">
              Trip To Greece
            </h3>
            <p className="text-xs text-gray-400 mb-4">
              14-29 June <span className="mx-1">|</span> by Robbin jo
            </p>

            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-sm">
                <img src={assets.leafIcon} alt="leaf-icon" />
              </span>
              <span className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-sm">
                <img src={assets.mapIcon} alt="map-icon" />
              </span>
              <span className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-sm">
                <img src={assets.sendIcon} alt="send-icon" />
              </span>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500 border-t border-gray-100 pt-3">
              <span>
                <img src={assets.buildingIcon} alt="building-icon" />
              </span>
              <span>24 people going</span>
            </div>
          </div>

          {/* Trip to rome card */}
          <div className="absolute bottom-6 -right-6 lg:right-0 bg-white rounded-2xl shadow-lg p-4 w-56">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-full overflow-hidden flex items-center justify-center text-sm">
                <img
                  src={assets.greeceBuilding}
                  alt=""
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div>
                <p className="text-[11px] text-gray-400 leading-none mb-1">
                  Ongoing
                </p>
                <p className="text-sm font-semibold text-[#0c1b3a] leading-none">
                  Trip to rome
                </p>
              </div>
            </div>

            <p className="text-xs text-indigo-500 font-medium mb-1">
              40% completed
            </p>
            <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden mb-3">
              <div className="w-2/5 h-full bg-indigo-500 rounded-full" />
            </div>

            {/* heart icon progress bar */}
            <div className="flex justify-end">
              <div className="w-9 h-9 bg-white rounded-full shadow-md flex items-center justify-center">
                <img src={assets.heartIcon} alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BookingSteps;
