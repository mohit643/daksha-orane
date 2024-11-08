import React from "react";

const CoursePageFeatuesSec = ({ featuresData }) => {
  return (
    <div className="CoursePageFeatuesSec secPad softBg">
      <h1 className="text-center mb-10">{featuresData?.title}</h1>
      <div className=" grid grid-cols-1 md:grid-cols-3 gap-10 items-stretch">
        {featuresData?.section.map((item, index) => (
          <div key={index} className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="bg-blue-500 p-1 rounded-full">{item.icon}</div>
              <h2>{item.title}</h2>
            </div>
            <p className="span">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CoursePageFeatuesSec;
