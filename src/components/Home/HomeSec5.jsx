import React from "react";
import { homeSec5Data } from "../../pageData";

const HomeSec5 = () => {
  return (
    <div className="HomeSec5 secPad bg-black">
      <h2 className=" text-center mb-10 text-white">Who Should Apply?</h2>

      <div className=" grid md:grid-cols-3 mt-5 gap-5  grid-cols-1">
        {homeSec5Data.map((data, index) => (
          <div
            // data-aos="flip-down"
            style={{ height: "30vh" }}
            className="HomeSec5_points justify-evenly p-5 rounded-xl items-stretch text-center my:auto flex flex-col  bg-white "
          >
            <div className="  rounded-full border border-gray-300 text-black p-2 w-fit mx-auto">
              {data.icon}
            </div>
            <h3 className="blueColor">{data?.title}</h3>
            <p>{data.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeSec5;
