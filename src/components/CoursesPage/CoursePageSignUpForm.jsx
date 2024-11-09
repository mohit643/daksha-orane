import React from "react";
import { Form, Input, Checkbox, Button, notification } from "antd";

const CoursePageSignUpForm = () => {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    console.log("Form values:", values);
    notification.success({
      message: "Registration Successful",
      description: "You have successfully registered for the webinar",
    });
    form.resetFields();
  };
  return (
    <div className="CoursePageSignUpForm secPad softBg">
      <div className="flex flex-col gap-5 p-5 bg-white rounded-lg w-full  md:max-w-[70%] mx-auto text-center">
        <h3>Register for Webinar</h3>
        <h3>
          Secure Your Spot for Just{" "}
          <span className=" text-blue-500">₹199/-</span>
        </h3>

        <div>
          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            className=" mx-auto space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Form.Item
                name="name"
                label="Name"
                rules={[{ required: true, message: "Please enter your name" }]}
              >
                <Input placeholder="Enter your name" />
              </Form.Item>

              <Form.Item
                name="email"
                label="Business Email"
                rules={[
                  {
                    required: true,
                    message: "Please enter your business email",
                  },
                  { type: "email", message: "Please enter a valid email" },
                ]}
              >
                <Input placeholder="Enter your business email" />
              </Form.Item>

              <Form.Item
                name="phone"
                label="Phone Number"
                rules={[
                  { required: true, message: "Please enter your phone number" },
                  {
                    pattern: /^[0-9]{10}$/,
                    message: "Enter a valid 10-digit number",
                  },
                ]}
              >
                <Input placeholder="Enter your phone number" />
              </Form.Item>

              <Form.Item
                name="queries"
                label="Ask Your Queries"
                rules={[{ required: true, message: "Please enter your query" }]}
              >
                <Input.TextArea placeholder="Enter your query" rows={1} />
              </Form.Item>
            </div>

            <Form.Item
              name="feeAgreement"
              valuePropName="checked"
              rules={[
                {
                  required: true,
                  message: "Please confirm the registration fee",
                },
              ]}
            >
              <Checkbox>
                I understand a fee of ₹199 is required to complete my
                registration.
              </Checkbox>
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                className="w-full md:w-auto"
              >
                Proceed to Payment
              </Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default CoursePageSignUpForm;
