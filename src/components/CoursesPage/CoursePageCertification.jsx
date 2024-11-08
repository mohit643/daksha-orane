import React from "react";

const CoursePageCertification = ({ showCertificationData }) => {
  return (
    <div className="CoursePageCertification secPad">
      <h1 className=" mb-10 text-center">
        Showcase Your Proven Expertise with SAP Certification
      </h1>
      <div className=" flex flex-col md:flex-row gap-10 items-center">
        <div className=" flex-1 softBg md:p-10 p-3 ">
          <p className="text-justify">{showCertificationData?.description}</p>
        </div>
        <div className="flex-1">
          {showCertificationData?.certifications?.map(
            (certification, index) => (
              <h2 className=" span mb-6">{certification}</h2>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default CoursePageCertification;
