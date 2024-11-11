import React from "react";
import logo from "./../../Image/logo.png";
import { FaChalkboardTeacher, FaClock } from "react-icons/fa";
import { Button } from "antd";
import { ourCoursesData } from "../../pageData";
import { useNavigate } from "react-router-dom";

const HomeSec7 = () => {
  const navigate = useNavigate();
  return (
    <div className="HomeSec7 md:max-h-[70vh] secPad flex md:flex-row flex-col gap-5">
      <div className="HomeSec7_left max-h-full flex-1 flex flex-col md:justify-between">
        <h1>Our Courses</h1>
        <div className="p-10">
          <img src={logo} className="w-full" alt="Logo" />
        </div>
      </div>

      <div className="HomeSec7_right overflow-scroll  flex flex-col gap-4 flex-1">
        {ourCoursesData.map((course, index) => (
          <div key={index} className="course-card  flex flex-col gap-3">
            <img src={course.image} alt={course.title} className="w-fit" />
            <div className="flex flex-col gap-5">
              <div>
                <h3 className="font-bold">{course.title}</h3>
                <p>{course.description}</p>
              </div>
              <div className="flex flex-col md:flex-row gap-5">
                <div className="flex gap-2 items-center">
                  <div className="bg-blue-500 p-1 rounded-full">
                    <FaClock className="p-1 text-white text-2xl" />
                  </div>
                  <span>Duration: {course.duration}</span>
                </div>
                <div className="flex gap-2 items-center">
                  <div className="bg-blue-500 p-1 rounded-full">
                    <FaChalkboardTeacher className="p-1 text-white text-2xl" />
                  </div>
                  <span>Mode: {course.mode}</span>
                </div>
              </div>
              <Button
                type="primary"
                className="w-fit"
                onClick={() => navigate(course.link)}
              >
                Know More
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeSec7;
