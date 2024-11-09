import React from "react";
import { homeSec5Data } from "../../pageData";

const HomeSec5 = () => {
  return (
    <div className="HomeSec5 secPad bg-black">
      <h2 className=" text-center font-bold  text-white">Who Should Apply?</h2>

      <div className=" grid md:grid-cols-3 mt-5 gap-5  grid-cols-1">
        {homeSec5Data.map((data, index) => (
          <div className="HomeSec5_points p-5 rounded-xl items-stretch text-center">
            <div className="mb-3 rounded-full border border-gray-300 bg-blue-500 text-white p-2 w-fit mx-auto">
              {data.icon}
            </div>
            <p className="font-bold">{data?.title}</p>
            <p className="span">{data.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeSec5;
