import React from "react";
import { homeSec10Data } from "../../pageData";

const HomeSec10 = () => {
  return (
    <div className="HomeSec10 secPad text-center">
      <h1 className="mb-5">Meet Our Mentors</h1>
      <div className="grid md:grid-cols-4 grid-cols-1 items-stretch gap-5 ">
        {homeSec10Data.map((mentor) => (
          <div className="border rounded-2xl ">
            <img src={mentor.image} className="m-auto aspect-square" alt="" />
            <div className="p-2">
              <h2>{mentor.name}</h2>
              <p className="span">{mentor.designation}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeSec10;
