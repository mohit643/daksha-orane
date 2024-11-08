import React from "react";
import homesec2_image from "./../../Image/homesec2_image.png";
import { GiTeacher } from "react-icons/gi";
import { FaHandshake } from "react-icons/fa";

const HomeSec3 = () => {
  return (
    <div className="HomeSec3 secPad flex flex-col md:flex-row gap-16 items-center">
      <div className="HomeSec3_left">
        <img src={homesec2_image} className="w-full" alt="" />
      </div>
      <div className="HomeSec3_right flex-1 ">
        <div className="flex flex-col gap-5">
          <h2 className="">
            Daksha is your gateway to a thriving career in SAP.
          </h2>
          <p>
            Looking to kickstart or accelerate your career in SAP? Daksha’s
            premium SAP certification program is designed to help you gain
            job-ready SAP skills in just 4-5 months. Our intensive program
            combines expert-led training, hands-on projects, mentorship, and
            paid internships to equip you with the skills demanded by top
            employers. With limited seats, paid internships and an intensive
            curriculum, this program is for high-potential candidates looking
            for rapid career growth.
          </p>

          <p>
            Join us to transform your career prospects and unlock your potential
            in the dynamic world of SAP.
          </p>

          <div className="flex gap-2 justify-between ">
            <div className="flex gap-1 items-center">
              <div className="bg-blue-500 p-1 rounded-full">
                <GiTeacher className=" p-1 text-white text-4xl" />
              </div>
              <div className="flex flex-col gap-0">
                <p>30+ Mentors</p>
                <span className="span">
                  Learn from Experienced Industry Experts
                </span>
              </div>
            </div>
            <div className="flex gap-1 items-center">
              <div className="bg-blue-500 p-1 rounded-full">
                <FaHandshake className="p-1 text-white  text-4xl" />
              </div>
              <div className="flex flex-col gap-0">
                <p>15+ Sponsors</p>
                <span className="span">
                  Get a Chance to Join Industry Leaders
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeSec3;
