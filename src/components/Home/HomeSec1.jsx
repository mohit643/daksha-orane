import { CalendarOutlined, ClockCircleOutlined } from "@ant-design/icons";
import React from "react";
import img1 from "./../../Image/homeSec1_1.png";
import bgImg from "./../../Image/home_sec1_bg.png";
import { Button } from "antd";

const HomeSec1 = () => {
  return (
    <div className="secPad relative flex md:flex-row flex-col gap-5 bg-black md:mt-5 mt-16  text-white items-center">
      <img src={bgImg} className="absolute top-0 left-0  z-0" alt="" />

      <div className="homeSec1_left flex flex-col gap-10 relative z-10 ">
        <h1 className="text-lg text-yellow-300">How to Break Into SAP!</h1>
        <p>
          Our top industry experts will share insights on SAP careers, key
          skills, and the future of the SAP job market.
        </p>
        <div>
          <p>Topics Covered:</p>
          <ul className="list-disc list-inside">
            <li>Understanding the SAP job market and opportunities.</li>
            <li>
              Overview of our training programs and how they prepare you for
              success.
            </li>
            <li>Live Q&A with SAP-certified professionals.</li>
            <li>
              Bonus: Get exclusive access to a free career guide when you attend
              the webinar.
            </li>
          </ul>
        </div>
        <div className="flex gap-3 flex-wrap">
          <div className="flex gap-3 items-center">
            <CalendarOutlined className="text-3xl" />
            <h2 className="text-yellow-400">5 December'24</h2>
          </div>
          <div className="flex gap-3 items-center">
            <ClockCircleOutlined className="text-3xl" />
            <h2 className="text-yellow-400">09:00 AM</h2>
          </div>
        </div>
        <Button className=" w-fit" type="default">
          Register for Webinar
        </Button>
      </div>

      <div className="homeSec1_right relative z-10 m-auto">
        <img src={img1} alt="" />
      </div>
    </div>
  );
};

export default HomeSec1;
