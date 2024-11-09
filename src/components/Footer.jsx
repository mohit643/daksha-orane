import React from "react";
import daskhImage from "./../Image/logo.png";
import { Button, Input } from "antd";

const Footer = () => {
  return (
    <div className="flex secPad flex-col justify-center text-center bg-black text-white gap-8">
      <img
        src={daskhImage}
        style={{ width: "7rem", margin: "0 auto" }}
        alt=""
      />
      <h2>Subscribe to Newsletter!</h2>
      <div className=" md:w-1/2 w-full mx-auto flex md:flex-row flex-col  gap-5">
        <Input placeholder="Enter your email" className="rounded-full" />
        <Button className="rounded-full w-fit mx-auto md:mx-0">
          Subscribe
        </Button>
      </div>

      <p className="span">Copyright 2024 Dakshaskills. All Rights Reserved.</p>
    </div>
  );
};

export default Footer;
