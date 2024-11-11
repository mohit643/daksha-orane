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
    <div
      data-aos="zoom-out"
      className="secPad  relative flex md:flex-row flex-col gap-5 bg-black mt-16 md:pt-[7vh]  text-white items-center"
    >
      <img src={bgImg} className="absolute top-0 left-0  z-0" alt="" />

      <div className="homeSec1_left flex flex-col gap-5 relative z-10  flex-1">
        <div className="flex flex-col gap-1">
          <h1 className="text-nowrap yellowColor">How to Break Into SAP!</h1>
          <h3>
            Our top industry experts will share insights on SAP careers, key
            skills, and the future of the SAP job market.
          </h3>
        </div>
        <div>
          <h3 className="mb-2">Topics Covered:</h3>
          <div className="flex flex-col gap-3">
            <p className="flex items-center">
              <CheckCircleFilled className="mr-2 text-lg text-white" />
              Understanding the SAP job market and opportunities.
            </p>
            <p className="flex  items-center">
              <CheckCircleFilled className="mr-2 text-lg text-white" />
              Overview of our training programs and how they prepare you for
              success.
            </p>
            <p className="flex items-center">
              <CheckCircleFilled className="mr-2 text-lg text-white" />
              Live Q&A with SAP-certified professionals.
            </p>
            <p className="flex items-center">
              <CheckCircleFilled className="mr-2 text-lg text-white" />
              Bonus: Get exclusive access to a free career guide when you attend
              the webinar.
            </p>
          </div>
        </div>
        <div className="flex gap-3 ">
          <div className="flex gap-3 items-center">
            <CalendarOutlined className="md:text-xl text-lg" />
            <h3 className="yellowColor dateTimeLP ">5 December 2024</h3>
          </div>
          <h3 className="">|</h3>
          <div className="flex gap-3 items-center">
            <ClockCircleOutlined className="md:text-xl text-lg" />
            <h3 className="yellowColor dateTimeLP">09:00 AM</h3>
          </div>
        </div>
        <Button
          className="text-lg py-2 h-full rounded-xl w-fit"
          type="default"
          style={{ backgroundColor: "#FFFCEF" }}
          onClick={() => setOpenModal(!openModal)}
        >
          Register for Webinar →
        </Button>
      </div>

      <div className=" md:inline hidden homeSec1_right z-10 my-auto ml-0 flex-1">
        <img src={img1} alt="" />
      </div>

      <RegsitrationModal openModal={openModal} setOpenModal={setOpenModal} />
    </div>
  );
};

export default HomeSec1;
