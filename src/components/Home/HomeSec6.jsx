import React from "react";
import company1 from "./../../Image/company1.png";
import company2 from "./../../Image/company2.png";
import company3 from "./../../Image/company3.jpeg";
import company4 from "./../../Image/company4.png";
import company5 from "./../../Image/company5.png";
import Marquee from "react-fast-marquee";

const HomeSec6 = () => {
  const imageArray = [company1, company2, company3, company4, company5];
  return (
    <div className="HomeSec6 secPad">
      <h1 className=" text-center">
        Upskill you Career & Work with brands like​
      </h1>
      <Marquee className="HomeSec6_images flex mt-10">
        {imageArray.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Company logo ${index + 1}`}
            className="HomeSec6_image md:mx-20 mx-5 "
          />
        ))}
      </Marquee>
    </div>
  );
};

export default HomeSec6;
