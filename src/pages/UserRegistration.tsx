import React, { useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { Card, Space, message, Typography, Row, Col, Select } from "antd";
import CustomButton from "../components/CustomButton";
import { LoadingOutlined, UserOutlined } from "@ant-design/icons";
import CustomInput from "../components/CustomInput";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const { Title, Text } = Typography;

const cityOptions = [
  { label: 'Karachi', value: 'karachi' },
  { label: 'Lahore', value: 'lahore' },
  { label: 'Islamabad', value: 'islamabad' },
  { label: 'Rawalpindi', value: 'rawalpindi' },
  { label: 'Faisalabad', value: 'faisalabad' },
  { label: 'Multan', value: 'multan' },
  { label: 'Peshawar', value: 'peshawar' },
  { label: 'Quetta', value: 'quetta' },
  { label: 'Sialkot', value: 'sialkot' },
  { label: 'Gujranwala', value: 'gujranwala' }
];

interface FormValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
  address: string;
  city: string;
}

const validationSchema = Yup.object().shape({
  name: Yup.string()
    .required("Name is required")
    .min(2, "Name must be at least 2 characters"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      "Password must contain at least one uppercase letter, one lowercase letter, and one number"
    ),
  confirmPassword: Yup.string()
    .required("Please confirm your password")
    .oneOf([Yup.ref("password")], "Passwords must match"),
  phone: Yup.string()
    .required("Phone number is required")
    .matches(/^\+?[1-9]\d{1,14}$/, "Invalid phone number"),
  address: Yup.string()
    .required("Address is required")
    .min(5, "Address must be at least 5 characters"),
  city: Yup.string()
    .required("City is required")
    .min(2, "City must be at least 2 characters"),
});

const UserRegistration: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const initialValues: FormValues = {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    address: "",
    city: "",
  };

  const handleSubmit = async (values: FormValues) => {
    setIsSubmitting(true);
    try {
      // Here you would typically make an API call to register the user
      await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulate API call
      console.log("Form submitted:", values);
      message.success("Registration successful! Please login to continue.");
      navigate("/login");
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4 }
    }
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      style={{ padding: '80px 24px' }}
    >
      <Card
        style={{ 
          maxWidth: 1200, 
          margin: "0 auto",
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }}
      >
        <Row gutter={[64, 48]}>
          {/* Left Column - Welcome Section */}
          <Col xs={24} md={8}>
            <motion.div
              variants={itemVariants}
              style={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                padding: '64px 32px'
              }}
            >
              <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                <UserOutlined style={{ fontSize: '48px', color: '#1890ff' }} />
              </div>
              <Title level={2} style={{ textAlign: 'center', marginBottom: '16px' }}>
                Welcome to Masjid
              </Title>
              <Text type="secondary" style={{ textAlign: 'center', fontSize: '16px' }}>
                Join our community to discover and connect with mosques near you. Your journey to spiritual connection starts here.
              </Text>
            </motion.div>
          </Col>

          {/* Right Column - Registration Form */}
          <Col xs={24} md={16}>
            <motion.div variants={itemVariants}>
              <Title level={3} style={{ marginBottom: '40px', marginTop: '16px' }}>Create Your Account</Title>
              <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
              >
                {({ errors, touched, setFieldValue }) => (
                  <Form>
                    <Row gutter={[32, 40]}>
                      {/* First Row: Full Name and City */}
                      <Col xs={24} sm={12}>
                        <CustomInput
                          label="Full Name"
                          placeholder="Enter your full name"
                          disabled={isSubmitting}
                          onChange={(e) => setFieldValue("name", e.target.value)}
                          error={errors.name}
                          touched={touched.name}
                          required
                        />
                      </Col>
                      <Col xs={24} sm={12}>
                        <div style={{ width: '100%' }}>
                          <div style={{ 
                            marginBottom: '6px',
                            color: 'rgba(0, 0, 0, 0.85)',
                            fontSize: '14px',
                            fontWeight: 500
                          }}>
                            City<span style={{ color: '#ff4d4f', marginLeft: '4px' }}>*</span>
                          </div>
                          <Select
                            placeholder="Select your city"
                            style={{ width: '100%' }}
                            options={cityOptions}
                            disabled={isSubmitting}
                            onChange={(value) => setFieldValue("city", value)}
                            status={errors.city && touched.city ? "error" : undefined}
                            size="large"
                          />
                          {errors.city && touched.city && (
                            <div style={{ color: '#ff4d4f', fontSize: '14px', marginTop: '4px' }}>
                              {errors.city}
                            </div>
                          )}
                        </div>
                      </Col>

                      {/* Second Row: Email and Phone */}
                      <Col xs={24} sm={12}>
                        <CustomInput
                          label="Email"
                          placeholder="Enter your email address"
                          disabled={isSubmitting}
                          onChange={(e) => setFieldValue("email", e.target.value)}
                          error={errors.email}
                          touched={touched.email}
                          required
                          type="email"
                        />
                      </Col>
                      <Col xs={24} sm={12}>
                        <CustomInput
                          label="Phone Number"
                          placeholder="Enter your phone number"
                          disabled={isSubmitting}
                          onChange={(e) => setFieldValue("phone", e.target.value)}
                          error={errors.phone}
                          touched={touched.phone}
                          required
                        />
                      </Col>

                      {/* Third Row: Password and Confirm Password */}
                      <Col xs={24} sm={12}>
                        <div>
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
                          <Text type="secondary" style={{ fontSize: '12px', marginTop: '4px', display: 'block' }}>
                            Must be at least 8 characters long with one uppercase letter, one lowercase letter, and one number
                          </Text>
                        </div>
                      </Col>
                      <Col xs={24} sm={12}>
                        <CustomInput
                          label="Confirm Password"
                          placeholder="Confirm your password"
                          disabled={isSubmitting}
                          onChange={(e) => setFieldValue("confirmPassword", e.target.value)}
                          error={errors.confirmPassword}
                          touched={touched.confirmPassword}
                          required
                          type="password"
                        />
                      </Col>

                      {/* Fourth Row: Address */}
                      <Col xs={24}>
                        <CustomInput
                          label="Address"
                          placeholder="Enter your complete address"
                          disabled={isSubmitting}
                          onChange={(e) => setFieldValue("address", e.target.value)}
                          error={errors.address}
                          touched={touched.address}
                          required
                          isTextArea
                        />
                      </Col>
                      <Col xs={24}>
                        <motion.div
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.99 }}
                        >
                          <CustomButton
                            htmlType="submit"
                            disabled={isSubmitting}
                            fullWidth
                          >
                            {isSubmitting ? (
                              <>
                                <LoadingOutlined /> Registering...
                              </>
                            ) : (
                              "Create Account"
                            )}
                          </CustomButton>
                        </motion.div>
                      </Col>
                    </Row>
                  </Form>
                )}
              </Formik>
            </motion.div>
          </Col>
        </Row>
      </Card>
    </motion.div>
  );
};

export default UserRegistration;