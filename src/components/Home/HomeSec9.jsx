import { Table } from "antd";
import React from "react";
import { homeSec9Data } from "../../pageData";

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
    },
    {
      title: "Other",
      dataIndex: "other",
      key: "other",
    },
  ];

  return (
    <div className="HomeSec9 HomeSec7 secPad">
      <h1 className="mb-5">Why Choose Daksha for Your SAP Training?</h1>
      <Table
        dataSource={homeSec9Data}
        columns={columns}
        pagination={false} // Disable pagination if not needed
        rowKey={(record) => record.feature}
        rowClassName={(record, index) => (index % 2 === 0 ? "striped-row" : "")} // Apply striped row style
      />
    </div>
  );
};

export default HomeSec9;
