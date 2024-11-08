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
      <div className="flex flex-col text-center">
        <h2>
          Our Esteemed Industry Partners – Collaborating with Leading
          Organizations
        </h2>
        <h3>
          Opening doors to internships, placements, and hands-on experience with
          industry leaders.
        </h3>
      </div>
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
