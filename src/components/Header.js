import React, { useState, useEffect } from "react";
import oraneImage from "../Image/logo.png";
import { Button, Drawer, Space } from "antd";
import {
  CloseOutlined,
  MenuFoldOutlined,
  MenuOutlined,
} from "@ant-design/icons";

function Header() {
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
  });

  const [open, setOpen] = useState(false);
  const showDrawer = () => {
    setOpen(true);
  };
  const onClose = () => {
    setOpen(false);
  };

  useEffect(() => {
    const calculateCountdown = () => {
      const now = new Date().getTime();
      const deadline = new Date("December 5, 2024 09:00:00").getTime();

      const distance = deadline - now;

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

      const formattedDays = String(days).padStart(2, "0");
      const formattedHours = String(hours).padStart(2, "0");
      const formattedMinutes = String(minutes).padStart(2, "0");

      setCountdown({
        days: formattedDays,
        hours: formattedHours,
        minutes: formattedMinutes,
      });
    };

    calculateCountdown();
    const intervalId = setInterval(calculateCountdown, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <header>
      <div className="px-5 py-2 md:px-16 fixed z-30 w-full bg-white flex flex-row justify-between items-center">
        <div className="logo">
          <img src={oraneImage} style={{ width: "7rem" }} alt="Daksha Logo" />
        </div>

        <Space className="md:hidden inline">
          <Button type="text" onClick={showDrawer}>
            <MenuOutlined />
          </Button>
        </Space>
        <Drawer title="Menu" onClose={onClose} placement="left" open={open}>
          <ul className="flex flex-col gap-8 ">
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/about-us">About Us</a>
            </li>
            <li>
              <a href="/program">Program</a>
            </li>
            <li>
              <a href="/contact">Contact</a>
            </li>
          </ul>
        </Drawer>

        <div className="md:inline hidden">
          <div className="countdown">
            <div className="countdown-item">
              <span> {countdown.days}</span> <p>Days</p>
            </div>
            <h1>:</h1>
            <div className="countdown-item">
              <span> {countdown.hours}</span> <p>Hours</p>
            </div>
            <h1>:</h1>
            <div className="countdown-item">
              <span>{countdown.minutes}</span>
              <p>Minutes</p>
            </div>
          </div>
        </div>

        <div className="md:inline hidden ">
          <div className="flex items-center gap-4">
            <ul className="flex flex-row gap-8 ">
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="/about-us">About Us</a>
              </li>
              <li>
                <a href="/program">Program</a>
              </li>
              <li>
                <a href="/contact">Contact</a>
              </li>
            </ul>

            <Button className="md:inline hidden text-sm" type="primary">
              Register for Webinar →
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
