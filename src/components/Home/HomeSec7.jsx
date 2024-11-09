import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import logo from "./../../Image/logo.png";
import { FaChalkboardTeacher, FaClock } from "react-icons/fa";
import { Button } from "antd";
import { ourCoursesData } from "../../pageData";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const HomeSec7 = () => {
  const rightSectionRef = useRef([]);

  useEffect(() => {
    // Animate each card using GSAP with ScrollTrigger
    rightSectionRef.current.forEach((el, index) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 100 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%", // Trigger animation when card is 80% into the viewport
            toggleActions: "play none none reverse",
          },
        }
      );
    });
  }, []);

  return (
    <div className="HomeSec7 secPad flex md:flex-row flex-col gap-5">
      <div className="HomeSec7_left flex-1 flex flex-col md:justify-between">
        <h1>Our Courses</h1>
        <div className="p-10">
          <img src={logo} className="w-full" alt="Logo" />
        </div>
      </div>

      <div className="HomeSec7_right flex flex-col gap-4 flex-1">
        {ourCoursesData.map((course, index) => (
          <div
            key={index}
            className="course-card flex flex-col gap-4"
            ref={(el) => (rightSectionRef.current[index] = el)}
          >
            <img src={course.image} alt={course.title} className="w-fit" />
            <div className="flex flex-col gap-8">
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
              <Button type="primary" className="w-fit" href={course.link}>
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
