import React from "react";
import { Collapse } from "antd";
import { MinusOutlined, PlusOutlined } from "@ant-design/icons";
import { theme } from "antd";
import { HomeSec13DataFaq } from "../pageData";
import { CheckCircleOutline } from "@mui/icons-material";

const getItems = (panelStyle) => {
  return HomeSec13DataFaq.map((item, index) => ({
    key: String(index + 1),
    label: item.question,
    children: (
      <div>
        <p>{item?.answer?.introduction}</p>
        <div className="flex flex-col gap-3">
          {item?.answer?.features?.map((feature, i) => (
            <p className="flex items-center">
              <CheckCircleOutline
                style={{ color: "#3e52ef" }}
                className="mr-2 text-lg "
              />
              {feature}
            </p>
          ))}
        </div>
      </div>
    ),
    style: panelStyle,
  }));
};

const FAQ = () => {
  const { token } = theme.useToken();
  const panelStyle = {
    marginBottom: 24,
    // background: token.colorFillAlter,
    borderRadius: token.borderRadiusLG,
    border: "none",
    boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.2)",
  };
  return (
    <div data-aos="fade-down" className="Section9FAQ secPad">
      <h2 className="  text-center mb-10">Frequently Asked Questions</h2>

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
