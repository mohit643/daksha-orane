import { CheckCircleOutlined } from "@ant-design/icons";
import React from "react";
import Marquee from "react-fast-marquee";

const HomeSec2 = () => {
  const data = [
    "Financial Mastery with SAP FICO",
    "Supply Chain Revolution with SAP MM & Ariba",
    "India's Largest SAP Education Partner",
  ];
  return (
    <div className="HomeSec2 p-3 ">
      <Marquee>
        {data.map((item) => (
          <div className="mx-10 flex items-center gap-2">
            <CheckCircleOutlined className=" text-lg text-blue-500  " />

            <p>{item}</p>
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default HomeSec2;
