import React from "react";
import img1 from "./../../Image/homeSec1_1.png";

const CoursePageHeroSec = ({ CoursePageHeroSecData }) => {
  return (
    <div
      style={{
        backgroundImage: `url(${CoursePageHeroSecData.backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className="CoursePageHeroSec secPad relative flex md:flex-row flex-col gap-5  md:mt-5 mt-16 min-h-fit  text-white items-center"
    >
      <div className="homeSec1_left flex flex-col gap-10 relative z-10 ">
        <h1 className="text-lg text-yellow-300">
          {CoursePageHeroSecData.title}
        </h1>

        <ul className="list-disc list-inside">
          {CoursePageHeroSecData.list.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="homeSec1_right relative z-10 m-auto">
        <img src={CoursePageHeroSecData.image} alt="" />
      </div>
    </div>
  );
};

export default CoursePageHeroSec;
