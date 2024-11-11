import React from "react";

const CoursePageFeatuesSec = ({ featuresData }) => {
  return (
    <div className="CoursePageFeatuesSec secPad softBg">
      <h2 className="text-center mb-10">{featuresData?.title}</h2>
      <div className=" grid grid-cols-1 md:grid-cols-3 gap-10 items-stretch">
        {featuresData?.section.map((item, index) => (
          <div
            data-aos={index % 2 === 0 ? "zoom-out" : "zoom-in"}
            key={index}
            className="flex flex-col gap-4 justify-between"
          >
            <div className="flex items-center gap-2">
              <div className="bg-blue-500 p-1 rounded-full">{item.icon}</div>
              <h3 className="">{item.title}</h3>
            </div>
            <p className="">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CoursePageFeatuesSec;
