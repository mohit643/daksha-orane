import React from "react";
import Marquee from "react-fast-marquee";

const ClientsLogos = () => {
  const logos = [];

  for (let i = 76; i <= 86; i++) {
    logos.push(require(`./../Image/clientLogos/image ${i}.png`));
  }

  const midIndex = Math.ceil(logos.length / 2);
  const logosFirstHalf = logos.slice(0, midIndex);

  return (
    <div className="homeSection2 secPad md:py-[15vh]">
      <div className="flex flex-col text-center">
        <h2 className=" ">Our Esteemed Industry Partners</h2>
        <h3>
          Opening Doors to Internships, Placements, and Real-World Experience.
        </h3>
      </div>
      <div className="homeSection2_marquee shadow-2xl">
        <Marquee direction="right" gradient={false} speed={100}>
          {logosFirstHalf.map((logo, index) => (
            <img
              className="clientLogo mr-10"
              key={index}
              src={logo}
              alt={`logo ${index + 76}`}
            />
          ))}
        </Marquee>
        {/* <Marquee direction="left" gradient={false} speed={40}>
          {logosSecondHalf.map((logo, index) => (
            <img
              className="clientLogo"
              key={index}
              src={logo}
              alt={`logo ${index + midIndex}`}
            />
          ))}
        </Marquee> */}
      </div>
    </div>
  );
};

export default ClientsLogos;
