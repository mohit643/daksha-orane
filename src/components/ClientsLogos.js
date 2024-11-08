import React from "react";
import Marquee from "react-fast-marquee";

const ClientsLogos = () => {
  const logos = [];

  for (let i = 76; i <= 93; i++) {
    logos.push(require(`./../Image/clientLogos/image ${i}.png`));
  }
  for (let i = 101; i <= 148; i++) {
    logos.push(require(`./../Image/clientLogos/image ${i}.png`));
  }

  const midIndex = Math.ceil(logos.length / 2);
  const logosFirstHalf = logos.slice(0, midIndex);
  const logosSecondHalf = logos.slice(midIndex);

  return (
    <div className="homeSection2 secPad">
      <h1 className="text-center">
        Upskill you Career & Work with brands like​
      </h1>
      <div className="homeSection2_marquee">
        <Marquee direction="right" gradient={false} speed={40}>
          {logosFirstHalf.map((logo, index) => (
            <img
              className="clientLogo"
              key={index}
              src={logo}
              alt={`logo ${index + 76}`}
            />
          ))}
        </Marquee>
        <Marquee direction="left" gradient={false} speed={40}>
          {logosSecondHalf.map((logo, index) => (
            <img
              className="clientLogo"
              key={index}
              src={logo}
              alt={`logo ${index + midIndex}`}
            />
          ))}
        </Marquee>
      </div>
    </div>
  );
};

export default ClientsLogos;
