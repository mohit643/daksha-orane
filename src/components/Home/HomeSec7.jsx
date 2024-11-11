import React, { useEffect } from "react";
import logo from "./../../Image/logo.png";
import { FaChalkboardTeacher, FaClock } from "react-icons/fa";
import { Button } from "antd";
import { ourCoursesData } from "../../pageData";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css"; // Ensure AOS CSS is imported

const HomeSec7 = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Initialize AOS when the component mounts
    AOS.init({
      startEvent: "DOMContentLoaded",
      offset: 300, // Set the offset to trigger the animation when the card is 300px into the viewport
      delay: 100, // Delay before the animation starts
      duration: 1000, // Animation duration
      easing: "ease", // Easing for the animation
      once: false, // Ensure the animation happens every time the card enters the viewport
      mirror: false, // Disable reverse animation when the card goes out of view
    });
  }, []);

  return (
    <div className="HomeSec7 h-full secPad flex md:flex-row flex-col gap-5">
      <div className="HomeSec7_left md:gap-32 gap-5 flex-1 flex flex-col">
        <h2>Our Courses</h2>
        <div className="md:inline hidden max-w-[90%] mx-auto">
          <img src={logo} className="w-full" alt="Logo" />
        </div>
      </div>

      <div className="HomeSec7_right flex flex-col gap-10 flex-1">
        {ourCoursesData.map((course, index) => (
          <div
            key={index}
            data-aos="zoom-in-left"
            className="course-card flex flex-col gap-3"
          >
            <img src={course.image} alt={course.title} className="w-full" />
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
