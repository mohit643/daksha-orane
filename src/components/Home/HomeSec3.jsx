import React from "react";
import { GiTeacher } from "react-icons/gi";
import { FaHandshake } from "react-icons/fa";
import video from "../../Image/video.mp4";

const HomeSec3 = () => {
  return (
    <div className="HomeSec3 secPad flex flex-col md:flex-row gap-5 md:gap-16 items-center">
      <div className="HomeSec3_left flex-1">
        <video width="100%" height="auto" muted autoPlay controls loop>
          <source src={video} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
      <div className="HomeSec3_right flex-1 ">
        <div className="flex flex-col gap-5">
          <h2 className="font-bold ">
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

          <div className="flex justify-evenly flex-col md:flex-row gap-5 ">
            <div className="flex gap-1 items-center">
              <div className="bg-blue-500 p-1 rounded-full">
                <GiTeacher className=" p-1 text-white text-4xl" />
              </div>
              <div className="flex flex-col gap-0">
                <p className=" font-bold">30+ Mentors</p>
                <p className="span">Learn from Experienced Industry Experts</p>
              </div>
            </div>
            <div className="flex gap-1 items-center">
              <div className="bg-blue-500 p-1 rounded-full">
                <FaHandshake className="p-1 text-white  text-4xl" />
              </div>
              <div className="flex flex-col gap-0">
                <p className=" font-bold">15+ Sponsors</p>
                <p className="span">Get a Chance to Join Industry Leaders</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeSec3;
