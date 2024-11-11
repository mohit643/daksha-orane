import React from "react";

const CoursePageVideoSection = ({ vidUrl }) => {
  return (
    <div className=" secPad">
      <video
        width="60%"
        className="  flex-1 mx-auto"
        height="auto"
        muted
        autoPlay
        controls
        loop
      >
        <source src={vidUrl} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default CoursePageVideoSection;
