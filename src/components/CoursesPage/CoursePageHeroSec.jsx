import React from "react";
import { CheckCircleFilled } from "@ant-design/icons";
import { Button } from "antd";
import RegsitrationModal from "../Modals/RegsitrationModal";

const CoursePageHeroSec = ({ CoursePageHeroSecData }) => {
  const [openModal, setOpenModal] = React.useState(false);
  return (
    <div
      style={{
        backgroundImage: `url(${CoursePageHeroSecData.backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className="CoursePageHeroSec secPad  relative flex md:grid md:grid-cols-5 flex-col gap-5 md:pt-[5rem] md:mt-5 mt-16 text-white items-center"
    >
      <div
        data-aos="zoom-out"
        className="homeSec1_left flex flex-col relative z-10 md:col-span-3"
      >
        <h1 className="yellowColor">{CoursePageHeroSecData.title}</h1>

        <div className="flex flex-col gap-3 mb-10">
          {CoursePageHeroSecData.list.map((item, index) => (
            <p key={index} className="flex items-center">
              <CheckCircleFilled className="mr-2 text-lg text-white" />
              {item}
            </p>
          ))}
        </div>

        <Button
          className="md:inline hidden text-lg py-2 h-full rounded-xl w-fit"
          type="default"
          style={{ backgroundColor: "#FFFCEF" }}
          onClick={() => setOpenModal(!openModal)}
        >
          Register for Webinar →
        </Button>
      </div>

      <div
        data-aos="zoom-out"
        className="homeSec1_right relative z-10 m-auto md:col-span-2"
      >
        <img src={CoursePageHeroSecData.image} alt="" />
      </div>
      <RegsitrationModal openModal={openModal} setOpenModal={setOpenModal} />
    </div>
  );
};

export default CoursePageHeroSec;
