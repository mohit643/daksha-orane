import React from "react";
import { CheckCircleFilled } from "@ant-design/icons";

const CoursePageHeroSec = ({ CoursePageHeroSecData }) => {
  return (
    <div
      style={{
        backgroundImage: `url(${CoursePageHeroSecData.backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className="CoursePageHeroSec secPad min-h-[70vh] relative flex md:grid md:grid-cols-5 flex-col gap-5 md:pt-[5rem] md:mt-5 mt-16 text-white items-center"
    >
      <div className="homeSec1_left flex flex-col gap-10 relative z-10 md:col-span-3">
        <h1 className="text-yellow-400">{CoursePageHeroSecData.title}</h1>

        <div>
          {CoursePageHeroSecData.list.map((item, index) => (
            <p key={index} className="flex items-center">
              <CheckCircleFilled className="mr-2 text-white" />
              {item}
            </p>
          ))}
        </div>
      </div>

      <div className="homeSec1_right relative z-10 m-auto md:col-span-2">
        <img src={CoursePageHeroSecData.image} alt="" />
      </div>
    </div>
  );
};

export default CoursePageHeroSec;
