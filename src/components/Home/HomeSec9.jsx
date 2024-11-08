import { Table } from "antd";
import React from "react";
import { homeSec9Data } from "../../pageData";
import { render } from "@testing-library/react";
import { CheckCircleOutlined } from "@ant-design/icons";
import { FaCross } from "react-icons/fa";
import { RxCrossCircled } from "react-icons/rx";

const HomeSec9 = () => {
  const columns = [
    {
      title: "Feature",
      dataIndex: "feature",
      key: "feature",
    },
    {
      title: "Daksh",
      dataIndex: "daksh",
      key: "daksh",
      render: (text) => (
        <div className="flex items-center gap-2">
          <CheckCircleOutlined className="text-green-500" /> <p>{text}</p>
        </div>
      ),
    },
    {
      title: "Other",
      dataIndex: "other",
      key: "other",
      render: (text) => (
        <div className="flex items-center gap-2">
          <RxCrossCircled className="text-red-500" /> <p>{text}</p>
        </div>
      ),
    },
  ];

  return (
    <div className="HomeSec9 HomeSec7 secPad">
      <h2 className="mb-5 text-center">
        Why Choose Daksha for Your SAP Training?
      </h2>
      <Table
        dataSource={homeSec9Data}
        columns={columns}
        pagination={false}
        scroll={{ x: "100%" }}
        rowKey={(record) => record.feature}
        rowClassName={(record, index) => (index % 2 === 0 ? "striped-row" : "")}
      />
    </div>
  );
};

export default HomeSec9;
