import React from "react";
import { homeSec10Data } from "../../pageData";

const HomeSec10 = () => {
  return (
    <div className="HomeSec10 secPad text-center">
      <h2 className="mb-5 font-bold  ">Meet Our Mentors</h2>
      <div className="grid md:grid-cols-4 grid-cols-1 items-stretch gap-5 ">
        {homeSec10Data.map((mentor) => (
          <div className="border rounded-2xl ">
            <img
              src={mentor.image}
              className="m-auto w-full aspect-square"
              alt=""
            />
            <div className="p-2">
              <h3>{mentor.name}</h3>
              <p className="span">{mentor.designation}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeSec10;
