import React from "react";

const CoursePageMentors = ({ mentorsData }) => {
  return (
    <div className="secPad">
      <h2 className="text-center">Meet Our Mentors</h2>

      {mentorsData.map((mentor, index) => (
        <div
          key={mentor.id}
          className={`${
            index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
          } flex items-center gap-10 mb-14 `}
        >
          <img
            src={mentor.mentorImage}
            className=" rounded-xl h-[35vh]   "
            alt={mentor.name}
          />
          <div className=" flex flex-col gap-5 ">
            <h3>Hello there, I am {mentor.mentorName}.</h3>
            <p>{mentor.mentorBio}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CoursePageMentors;
