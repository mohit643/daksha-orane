import React from "react";
import { homeSec3Data } from "../../pageData";
import { CheckCircleOutlined } from "@ant-design/icons";

const HomeSec4 = () => {
  return (
    <div className="HomeSec4 secPad">
      <div className="flex flex-col text-center">
        <h2>Our Promise</h2>
        <h3>Empowering You for a Rewarding Career in SAP</h3>
      </div>

      <div className=" mt-5 grid md:grid-cols-2  grid-cols-1 gap-5">
        {homeSec3Data.map((data, index) => (
          <div
            data-aos={index % 2 === 0 ? "zoom-in-right" : "zoom-in-left"}
            className={`${
              index % 2 === 0 ? "homeSec3Data_box" : "homeSec3Data_box_next"
            } bg-white flex gap-5 flex-col md:flex-row items-stretch border p-2 md:p-10`}
          >
            <div className="icon mx-auto">{data.icon}</div>
            <div className=" flex flex-col gap-2">
              <h3>{data.heading}</h3>

              {data.points.map((point, index) => (
                <p key={index} className="flex items-start gap-2">
                  <CheckCircleOutlined className=" text-lg mt-1 text-blue-500" />{" "}
                  {point}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeSec4;
