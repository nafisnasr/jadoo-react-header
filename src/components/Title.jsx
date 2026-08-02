import React from "react";

function Title({ title, subtitle }) {
  return (
    <div className="text-center mb-16">
      <p className="text-gray-400 tracking-widest text-sm font-semibold mb-2">
        {subtitle}
      </p>
      <h2 className="font-serif text-4xl lg:text-5xl text-[#0c1b3a] font-bold">
        {title}
        
      </h2>
    </div>
  );
}

export default Title;
