import React from "react";
import { homeSec11Data } from "../../pageData";
import { SiComma } from "react-icons/si";

const HomeSec11 = () => {
  return (
    <div className="HomeSec11 secPad mb-[5vh]">
      <h2 className=" text-center">Our Students’ Testimonials</h2>

      <div className=" mt-10 grid md:grid-cols-3 grid-cols-1 gap-10 ">
        {homeSec11Data.map((data, index) => (
          <div className="shadow-lg p-7 rounded-xl flex flex-col gap-5">
            <div className=" flex gap-0">
              <SiComma
                style={{
                  marginRight: "-.5rem",
                  transform: "rotate(180deg) ",
                }}
                className="text-blue-500 text-3xl"
              />
              <SiComma
                style={{
                  transform: "rotate(180deg) ",
                }}
                className="text-blue-500 text-3xl"
              />
            </div>

            <p className=" text-justify">{data?.testimonial}</p>
            <hr />
            <div className="flex gap-2 items-center">
              <div className="bg-black p-1 w-[8vh] rounded-full">
                <img
                  src={data?.image}
                  className="rounded-full aspect-square"
                  alt=""
                />
              </div>
              <div>
                <p className="">{data?.name}</p>
                <p className="span">{data?.designation}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeSec11;
