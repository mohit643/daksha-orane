import React from "react";
import HomeimgSec7 from "./../../Image/homeSec7.png";
import course1Img from "./../../Image/course1.png";
import { FaChalkboardTeacher, FaClock } from "react-icons/fa";
import { Button } from "antd";

const HomeSec7 = () => {
  return (
    <div className="HomeSec7 secPad">
      <div className=" flex md:flex-row flex-col gap-5">
        <div className="HomeSec7_left flex-1 flex flex-col md:justify-between">
          <h1>Our Courses</h1>
          <div className="px-10">
            <img src={HomeimgSec7} alt="" />
          </div>
        </div>
        <div className="HomeSec7_right  flex flex-col gap-8 flex-1">
          <img src={course1Img} alt="" className="w-fit " />
          <div className="flex flex-col gap-8">
            <h2>Financial Mastery with SAP FICO</h2>
            <span>
              Master financial processes with SAP FICO, covering accounting,
              reporting, and automation. Gain hands-on experience to handle
              tasks like month-end closing and profitability analysis.
            </span>
            <div className="flex flex-col md:flex-row gap-5">
              <div className=" flex gap-2 items-center">
                <FaClock className=" text-3xl bg-blue-500 rounded-full p-1" />
                <span className="span">Duration: 4 Months</span>
              </div>
              <div className=" flex gap-2 items-center">
                <FaChalkboardTeacher className=" text-3xl bg-blue-500 rounded-full p-1" />
                <span className="span">Mode: Hybrid (Online + Offline)</span>
              </div>
            </div>
            <Button type="primary" className="w-fit">
              Know More
            </Button>
          </div>
        </div>
      </div>
      {/* <div className=" mt-10 text-center">View All</div> */}
    </div>
  );
};

export default HomeSec7;
