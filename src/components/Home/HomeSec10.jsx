import React from "react";
import { homeSec10Data } from "../../pageData";

const HomeSec10 = () => {
  return (
    <div className="HomeSec10 secPad text-center">
      <h2 className="mb-5 md:mb-10">Meet Our Mentors</h2>
      <div className="grid md:grid-cols-4 grid-cols-1 items-stretch gap-5 ">
        {homeSec10Data.map((mentor) => (
          <div className="shadow-2xl rounded-2xl max-w-[30vh] aspect-square ">
            <img src={mentor.image} className="m-auto " alt="" />
            <div className="pb-10 p-5 text-left">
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
