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
      <h1>Subscribe to Newsletter!</h1>
      <div className=" w-1/2 mx-auto flex gap-5">
        <Input placeholder="Enter your email" className="rounded-full" />
        <Button className="rounded-full">Subscribe</Button>
      </div>

      <p>Copyright 2024 Dakshaskills. All Rights Reserved.</p>
    </div>
  );
};

export default Footer;
