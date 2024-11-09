import React, { useState, useEffect } from "react";
import oraneImage from "../Image/logo.png";
import { Button, Collapse, Drawer, Space } from "antd";
import {
  CloseOutlined,
  MenuFoldOutlined,
  MenuOutlined,
} from "@ant-design/icons";
import { Menu, Dropdown } from "antd";
import { useNavigate } from "react-router-dom";
import RegsitrationModal from "./Modals/RegsitrationModal";

function Header() {
  const navigate = useNavigate();
  const [openModal, setOpenModal] = React.useState(false);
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

  const items = [
    {
      key: "solutions",
      label: "Programs",
      children: (
        <>
          <p className="navbarMobileLinkP" onClick={() => navigate("/fico")}>
            Finance
          </p>
          <p
            className="navbarMobileLinkP"
            onClick={() => navigate("/humanResource")}
          >
            Human Resources
          </p>
          <p
            className="navbarMobileLinkP"
            onClick={() => navigate("/procurement")}
          >
            Procurement
          </p>
          <p className="navbarMobileLinkP" onClick={() => navigate("/sales")}>
            Sales
          </p>
        </>
      ),
    },

    // {
    //   key: "contact",
    //   label: "Contact",
    //   children: (
    //     <>
    //       <p className="navbarMobileLinkP">
    //         <PhoneOutlined /> 01204496788
    //       </p>
    //       <p className="navbarMobileLinkP">
    //         <MailOutlined />{" "}
    //         <a href="mailto:sales@oraneconsulting.com">
    //           sales@oraneconsulting.com
    //         </a>
    //       </p>
    //     </>
    //   ),
    // },
  ];

  const solutions = (
    <Menu>
      <Menu.Item onClick={() => navigate("/fico")} key="1">
        Finance
      </Menu.Item>
      <Menu.Item onClick={() => navigate("/humanResource")} key="2">
        Human Resources
      </Menu.Item>
      <Menu.Item onClick={() => navigate("/procurement")} key="3">
        Procurement
      </Menu.Item>
      <Menu.Item onClick={() => navigate("/sales")} key="4">
        Sales
      </Menu.Item>
    </Menu>
  );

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
    <header className="header">
      <div className="px-5 py-2 md:px-16 fixed z-30 w-full bg-white flex flex-row justify-between items-center">
        <div className="logo">
          <img
            src={oraneImage}
            className=" max-w-[8rem] md:max-w-[10rem] cursor-pointer "
            alt="Daksha Logo"
            onClick={() => navigate("/")}
          />
        </div>

        <div className="md:inline hidden pt-2">
          <div className="countdown">
            <div className="countdown-item">
              <span> {countdown.days}</span> <p>Days</p>
            </div>
            <h2 className="mb-5">:</h2>
            <div className="countdown-item">
              <span> {countdown.hours}</span> <p>Hours</p>
            </div>
            <h2 className="mb-5">:</h2>
            <div className="countdown-item">
              <span>{countdown.minutes}</span>
              <p>Minutes</p>
            </div>
          </div>
        </div>

        <div className="md:inline hidden ">
          <div className="flex items-center gap-4">
            <div className="flex flex-row gap-8 ">
              <p
                className="cursor-pointer menuBar"
                onClick={() => navigate("/")}
              >
                Home
              </p>

              <p
                className="cursor-pointer menuBar"
                onClick={() => navigate("/about-us")}
              >
                About
              </p>
              <Dropdown overlay={solutions}>
                <Space>
                  <p
                    className="cursor-pointer menuBar"
                    onClick={(e) => e.preventDefault()}
                  >
                    Programs
                  </p>
                </Space>
              </Dropdown>

              <p
                className="cursor-pointer menuBar"
                onClick={() => navigate("/contact")}
              >
                Contact
              </p>
            </div>

            <Button
              className="md:inline hidden text-lg h-full rounded-xl"
              type="primary"
              onClick={() => setOpenModal(!openModal)}
            >
              Register for Webinar →
            </Button>
          </div>
        </div>

        <Space className="md:hidden inline">
          <Button type="text" onClick={showDrawer}>
            <MenuOutlined />
          </Button>
        </Space>
        <Drawer title="Menu" onClose={onClose} placement="left" open={open}>
          <div className="countdown justify-center mb-10">
            <div className="countdown-item">
              <span> {countdown.days}</span> <p>Days</p>
            </div>
            <h2 className="mb-5">:</h2>
            <div className="countdown-item">
              <span> {countdown.hours}</span> <p>Hours</p>
            </div>
            <h2 className="mb-5">:</h2>
            <div className="countdown-item">
              <span>{countdown.minutes}</span>
              <p>Minutes</p>
            </div>
          </div>
          <div className="flex flex-col gap-8 ">
            <p
              className="cursor-pointer menuBar"
              style={{ padding: "1rem 0" }}
              onClick={() => navigate("/")}
            >
              Home
            </p>

            <p
              className="cursor-pointer menuBar"
              style={{ padding: "1rem 0" }}
              onClick={() => navigate("/about-us")}
            >
              About
            </p>
            <Collapse
              ghost
              expandIconPosition="end"
              items={items.map((item) => ({
                ...item,
                children: <div onClick={onClose}>{item.children}</div>,
              }))}
            />

            <p
              className="cursor-pointer menuBar"
              style={{ padding: "1rem 0" }}
              onClick={() => navigate("/contact")}
            >
              Contact
            </p>
          </div>
        </Drawer>
      </div>

      <RegsitrationModal openModal={openModal} setOpenModal={setOpenModal} />
    </header>
  );
}

export default Header;
