import React from "react";
import { CaretRightOutlined } from "@ant-design/icons";
import { Collapse, theme } from "antd";
import { HomeSec13DataFaq } from "../../pageData";

const HomeSec13 = () => {
  const panelStyle = {
    marginBottom: 24,
    border: "none",
    background: "#ffffcef",
  };

  const getItems = (style) =>
    HomeSec13DataFaq.map((item, index) => ({
      key: index.toString(),
      label: (
        <div className="flex justify-between items-center w-full">
          <span>{item.question}</span>
        </div>
      ),
      children: <p className="pl-4">Answer for "{item.question}" goes here.</p>,
      style,
    }));
  return (
    <div className="HomeSec13 secPad">
      <h1 className="text-center mb-10">Frequently Asked Questions</h1>
      <Collapse
        bordered={false}
        defaultActiveKey={["0"]}
        expandIconPosition="end"
        style={{ backgroundColor: "#ffffcef" }}
        expandIcon={({ isActive }) => (
          <CaretRightOutlined rotate={isActive ? 90 : 0} />
        )}
        items={getItems(panelStyle)}
      />
    </div>
  );
};

export default HomeSec13;
