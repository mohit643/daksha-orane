import {
  CalendarOutlined,
  CheckCircleFilled,
  ClockCircleOutlined,
} from "@ant-design/icons";
import React from "react";
import img1 from "./../../Image/homeSec1_1.png";
import bgImg from "./../../Image/home_sec1_bg.png";
import { Button } from "antd";
import RegsitrationModal from "../Modals/RegsitrationModal";

const HomeSec1 = () => {
  const [openModal, setOpenModal] = React.useState(false);
  return (
    <div className="secPad relative flex md:flex-row flex-col gap-5 bg-black mt-16 md:pt-[5rem]  text-white items-center">
      <img src={bgImg} className="absolute top-0 left-0  z-0" alt="" />

      <div className="homeSec1_left flex flex-col gap-6 relative z-10  flex-1">
        <h1 className="text-nowrap text-yellow-400">How to Break Into SAP!</h1>
        <h3>
          Our top industry experts will share insights on SAP careers, key
          skills, and the future of the SAP job market.
        </h3>
        <div>
          <h3>Topics Covered:</h3>
          <div>
            <p className="flex items-center">
              <CheckCircleFilled className="mr-2 text-white" />
              Understanding the SAP job market and opportunities.
            </p>
            <p className="flex items-center">
              <CheckCircleFilled className="mr-2 text-white" />
              Overview of our training programs and how they prepare you for
              success.
            </p>
            <p className="flex items-center">
              <CheckCircleFilled className="mr-2 text-white" />
              Live Q&A with SAP-certified professionals.
            </p>
            <p className="flex items-center">
              <CheckCircleFilled className="mr-2 text-white" />
              Bonus: Get exclusive access to a free career guide when you attend
              the webinar.
            </p>
          </div>
        </div>
        <div className="flex gap-3 mx-auto md:mx-0">
          <div className="flex gap-3 items-center">
            <CalendarOutlined className="md:text-3xl text-lg" />
            <h2 className="text-yellow-400 dateTimeLP">5 December 2024</h2>
          </div>
          <h2 className="">|</h2>
          <div className="flex gap-3 items-center">
            <ClockCircleOutlined className="md:text-3xl text-lg" />
            <h2 className="text-yellow-400 dateTimeLP">09:00 AM</h2>
          </div>
        </div>
        <Button
          onClick={() => setOpenModal(!openModal)}
          className="w-fit mx-auto md:mx-0 h-full py-3 px-6"
          type="default"
        >
          Register for Webinar →
        </Button>
      </div>

      <div className="homeSec1_right relative z-10 m-auto flex-1">
        <img src={img1} alt="" />
      </div>

      <RegsitrationModal openModal={openModal} setOpenModal={setOpenModal} />
    </div>
  );
};

export default HomeSec1;
