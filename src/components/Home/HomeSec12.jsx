import React from "react";
import { HomeSec12Data } from "../../pageData";

const HomeSec12 = () => {
  return (
    <div className="HomeSec12 secPad bg-black">
      <h2 className="font-bold text-white mb-5 text-center">
        Upskill with the Right Learning
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4">
        {HomeSec12Data.map((item, index) => (
          <div
            key={index}
            className="relative h-64 w-full rounded-xl overflow-hidden bg-cover bg-center shadow-lg"
            style={{ backgroundImage: `url(${item.bgImage})` }}
          >
            <div className="absolute bottom-0 left-0 w-full   p-4 text-white">
              <p className="font-bold">{item.heading}</p>
              <p className="span">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeSec12;
