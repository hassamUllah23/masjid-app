import React from 'react';
import { Typography, Row, Col, Form, Input, Card, Space, message } from 'antd';
import CustomButton from '../components/CustomButton';
import {
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  SendOutlined
} from '@ant-design/icons';
import PageTransition from '../components/PageTransition';

const { Title, Paragraph, Text } = Typography;
const { TextArea } = Input;

const Contact: React.FC = () => {
  const [form] = Form.useForm();

  const onFinish = (values: any) => {
    // Here you would typically make an API call to submit the form
    console.log('Form submitted:', values);
    message.success('Message sent successfully! We will get back to you soon.');
    form.resetFields();
  };

  return (
    <PageTransition>
      <div style={{ padding: '48px 24px' }}>
        <Row justify="center">
          <Col xs={24} md={20} lg={16}>
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <Title level={1}>Contact Us</Title>
              <Paragraph style={{ fontSize: '18px', color: '#666' }}>
                Have questions or suggestions? We'd love to hear from you.
              </Paragraph>
            </div>

            <Row gutter={[48, 48]}>
              <Col xs={24} md={10}>
                <Space direction="vertical" size={32} style={{ width: '100%' }}>
                  <div>
                    <Title level={3}>Get in Touch</Title>
                    <Paragraph>
                      We're here to help and answer any questions you might have. We look forward to hearing from you.
                    </Paragraph>
                  </div>

                  <Space direction="vertical" size={24} style={{ width: '100%' }}>
                    <Card size="small" style={{ background: '#f5f5f5', border: 'none' }}>
                      <Space align="start">
                        <MailOutlined style={{ fontSize: '24px', color: '#1890ff' }} />
                        <div>
                          <Text strong style={{ display: 'block' }}>Email</Text>
                          <Text type="secondary">info@masjidfinder.com</Text>
                        </div>
                      </Space>
                    </Card>

                    <Card size="small" style={{ background: '#f5f5f5', border: 'none' }}>
                      <Space align="start">
                        <PhoneOutlined style={{ fontSize: '24px', color: '#1890ff' }} />
                        <div>
                          <Text strong style={{ display: 'block' }}>Phone</Text>
                          <Text type="secondary">+92 300 1234567</Text>
                        </div>
                      </Space>
                    </Card>

                    <Card size="small" style={{ background: '#f5f5f5', border: 'none' }}>
                      <Space align="start">
                        <EnvironmentOutlined style={{ fontSize: '24px', color: '#1890ff' }} />
                        <div>
                          <Text strong style={{ display: 'block' }}>Address</Text>
                          <Text type="secondary">Karachi, Pakistan</Text>
                        </div>
                      </Space>
                    </Card>
                  </Space>
                </Space>
              </Col>

              <Col xs={24} md={14}>
                <Card>
                  <Form
                    form={form}
                    layout="vertical"
                    onFinish={onFinish}
                    requiredMark={false}
                  >
                    <Row gutter={16}>
                      <Col xs={24} sm={12}>
                        <Form.Item
                          name="firstName"
                          label="First Name"
                          rules={[{ required: true, message: 'Please enter your first name' }]}
                        >
                          <Input size="large" placeholder="Enter your first name" />
                        </Form.Item>
                      </Col>
                      <Col xs={24} sm={12}>
                        <Form.Item
                          name="lastName"
                          label="Last Name"
                          rules={[{ required: true, message: 'Please enter your last name' }]}
                        >
                          <Input size="large" placeholder="Enter your last name" />
                        </Form.Item>
                      </Col>
                    </Row>

                    <Form.Item
                      name="email"
                      label="Email"
                      rules={[
                        { required: true, message: 'Please enter your email' },
                        { type: 'email', message: 'Please enter a valid email' }
                      ]}
                    >
                      <Input size="large" placeholder="Enter your email" />
                    </Form.Item>

                    <Form.Item
                      name="subject"
                      label="Subject"
                      rules={[{ required: true, message: 'Please enter a subject' }]}
                    >
                      <Input size="large" placeholder="What is this regarding?" />
                    </Form.Item>

                    <Form.Item
                      name="message"
                      label="Message"
                      rules={[{ required: true, message: 'Please enter your message' }]}
                    >
                      <TextArea
                        rows={6}
                        placeholder="How can we help you?"
                        style={{ resize: 'none' }}
                      />
                    </Form.Item>

                    <Form.Item>
                      <CustomButton
                        htmlType="submit"
                        icon={<SendOutlined />}
                        fullWidth
                      >
                        Send Message
                      </CustomButton>
                    </Form.Item>
                  </Form>
                </Card>
              </Col>
            </Row>
          </Col>
        </Row>
      </div>
    </PageTransition>
  );
};

export default Contact;