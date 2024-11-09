import React from "react";
import { Collapse } from "antd";
import { MinusOutlined, PlusOutlined } from "@ant-design/icons";
import { theme } from "antd";
import { HomeSec13DataFaq } from "../pageData";

const getItems = (panelStyle) => {
  return HomeSec13DataFaq.map((item, index) => ({
    key: String(index + 1),
    label: item.question,
    children: <p>{item.answer}</p>,
    style: panelStyle,
  }));
};

const FAQ = () => {
  const { token } = theme.useToken();
  const panelStyle = {
    marginBottom: 24,
    background: token.colorFillAlter,
    borderRadius: token.borderRadiusLG,
    border: "none",
  };
  return (
    <div data-aos="fade-up" className="Section9FAQ secPad">
      <h2 className=" font-bold text-center mb-10">
        Frequently Asked Questions
      </h2>

      <div className="md:w-2/3 w-full mx-auto">
        <Collapse
          bordered={false}
          defaultActiveKey={["1"]}
          expandIcon={({ isActive }) =>
            isActive ? <MinusOutlined /> : <PlusOutlined />
          }
          style={{
            background: token.colorBgContainer,
            textAlign: "left",
          }}
          items={getItems(panelStyle)}
        />
      </div>
    </div>
  );
};

export default FAQ;
