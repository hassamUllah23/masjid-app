import React, { useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { Card, Space, Typography, message } from "antd";
import CustomButton from "../components/CustomButton";
import { LoadingOutlined, UserOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import CustomInput from "../components/CustomInput";

const { Text, Link } = Typography;

interface LoginFormValues {
  email: string;
  password: string;
}

const validationSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .required("Password is required"),
});

const Login: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const initialValues: LoginFormValues = {
    email: "",
    password: "",
  };

  const handleSubmit = async (values: LoginFormValues) => {
    setIsSubmitting(true);
    try {
      // Here you would typically make an API call to authenticate the user
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate API call
      console.log("Form submitted:", values);
      message.success("Login successful! Welcome back.");
      navigate("/dashboard");
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ 
      maxWidth: 400,
      margin: "40px auto",
      padding: "0 16px"
    }}>
      <Card>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <UserOutlined style={{ fontSize: 48, color: "#1890ff", marginBottom: 16 }} />
          <h1 style={{ fontSize: 24, margin: 0 }}>Welcome Back</h1>
          <Text type="secondary">Sign in to your account</Text>
        </div>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched, setFieldValue }) => (
            <Form>
              <Space direction="vertical" style={{ width: "100%" }} size="large">
                <CustomInput
                  label="Email"
                  placeholder="Enter your email"
                  disabled={isSubmitting}
                  onChange={(e) => setFieldValue("email", e.target.value)}
                  error={errors.email}
                  touched={touched.email}
                  required
                  type="email"
                />

                <CustomInput
                  label="Password"
                  placeholder="Enter your password"
                  disabled={isSubmitting}
                  onChange={(e) => setFieldValue("password", e.target.value)}
                  error={errors.password}
                  touched={touched.password}
                  required
                  type="password"
                />

                <CustomButton
                  htmlType="submit"
                  disabled={isSubmitting}
                  fullWidth
                >
                  {isSubmitting ? (
                    <>
                      <LoadingOutlined /> Signing in...
                    </>
                  ) : (
                    "Sign In"
                  )}
                </CustomButton>

                <div style={{ textAlign: "center" }}>
                  <Text type="secondary">
                    Don't have an account?{" "}
                    <Link onClick={() => navigate("/user-registration")}>
                      Sign up now
                    </Link>
                  </Text>
                </div>
              </Space>
            </Form>
          )}
        </Formik>
      </Card>
    </div>
  );
};

export default Login;