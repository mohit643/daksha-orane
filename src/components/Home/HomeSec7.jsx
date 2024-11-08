import React from "react";
import logo from "./../../Image/logo.png";
import course1Img from "./../../Image/course1.png";
import { FaChalkboardTeacher, FaClock } from "react-icons/fa";
import { Button } from "antd";
import { ourCoursesData } from "../../pageData";

const HomeSec7 = () => {
  return (
    <div className="HomeSec7 secPad">
      <div className=" flex md:flex-row flex-col gap-5">
        <div className="HomeSec7_left flex-1 flex flex-col md:justify-between">
          <h1>Our Courses</h1>
          <div className="p-10">
            <img src={logo} className="w-full" alt="" />
          </div>
          <div></div>
        </div>
        <div className="HomeSec7_right flex flex-col gap-4 flex-1">
          {ourCoursesData.map((course, index) => (
            <div key={index} className="flex flex-col gap-4">
              <img src={course.image} alt={course.title} className="w-fit" />
              <div className="flex flex-col gap-8">
                <div>
                  <h2 className="font-bold">{course.title}</h2>
                  <p>{course.description}</p>
                </div>
                <div className="flex flex-col md:flex-row gap-5">
                  <div className="flex gap-2 items-center">
                    <div className="bg-blue-500 p-1 rounded-full">
                      <FaClock className="p-1 text-white text-2xl" />
                    </div>
                    <span className="span">Duration: {course.duration}</span>
                  </div>
                  <div className="flex gap-2 items-center">
                    <div className="bg-blue-500 p-1 rounded-full">
                      <FaChalkboardTeacher className="p-1 text-white text-2xl" />
                    </div>
                    <span className="span">Mode: {course.mode}</span>
                  </div>
                </div>
                <Button type="primary" className="w-fit" href={course.link}>
                  Know More
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* <div className=" mt-10 text-center">View All</div> */}
    </div>
  );
};

export default HomeSec7;
