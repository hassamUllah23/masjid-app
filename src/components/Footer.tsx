import React from 'react';
import { Layout, Row, Col, Typography, Space, Divider } from 'antd';
import { Link } from 'react-router-dom';
import {
  FacebookOutlined,
  TwitterOutlined,
  InstagramOutlined,
  LinkedinOutlined,
} from '@ant-design/icons';

const { Text, Title } = Typography;
const { Footer: AntFooter } = Layout;

const Footer: React.FC = () => {
  return (
    <AntFooter style={{ background: '#001529', padding: '48px 24px 24px' }}>
      <Row gutter={[48, 32]} justify="space-between">
        <Col xs={24} sm={12} md={6}>
          <Title level={4} style={{ color: 'white', marginBottom: '20px' }}>
            Masjid Finder
          </Title>
          <Text style={{ color: 'rgba(255,255,255,0.65)' }}>
            Helping Muslims find and connect with mosques in their area. Get accurate prayer times, facilities information, and directions.
          </Text>
        </Col>

        <Col xs={24} sm={12} md={6}>
          <Title level={4} style={{ color: 'white', marginBottom: '20px' }}>
            Quick Links
          </Title>
          <Space direction="vertical" size={12}>
            <Link to="/" style={{ color: 'rgba(255,255,255,0.65)' }}>
              Home
            </Link>
            <Link to="/mosques" style={{ color: 'rgba(255,255,255,0.65)' }}>
              Find Mosques
            </Link>
            <Link to="/about" style={{ color: 'rgba(255,255,255,0.65)' }}>
              About Us
            </Link>
            <Link to="/contact" style={{ color: 'rgba(255,255,255,0.65)' }}>
              Contact
            </Link>
          </Space>
        </Col>

        <Col xs={24} sm={12} md={6}>
          <Title level={4} style={{ color: 'white', marginBottom: '20px' }}>
            Contact Us
          </Title>
          <Space direction="vertical" size={12} style={{ color: 'rgba(255,255,255,0.65)' }}>
            <Text style={{ color: 'rgba(255,255,255,0.65)' }}>
              Email: info@masjidfinder.com
            </Text>
            <Text style={{ color: 'rgba(255,255,255,0.65)' }}>
              Phone: +92 300 1234567
            </Text>
            <Text style={{ color: 'rgba(255,255,255,0.65)' }}>
              Address: Karachi, Pakistan
            </Text>
          </Space>
        </Col>

        <Col xs={24} sm={12} md={6}>
          <Title level={4} style={{ color: 'white', marginBottom: '20px' }}>
            Follow Us
          </Title>
          <Space size={16}>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <FacebookOutlined style={{ color: 'white', fontSize: '24px' }} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <TwitterOutlined style={{ color: 'white', fontSize: '24px' }} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <InstagramOutlined style={{ color: 'white', fontSize: '24px' }} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              <LinkedinOutlined style={{ color: 'white', fontSize: '24px' }} />
            </a>
          </Space>
        </Col>
      </Row>

      <Divider style={{ background: 'rgba(255,255,255,0.1)', margin: '32px 0 24px' }} />

      <Row justify="space-between" align="middle">
        <Col>
          <Text style={{ color: 'rgba(255,255,255,0.45)' }}>
            © {new Date().getFullYear()} Masjid Finder. All rights reserved.
          </Text>
        </Col>
        <Col>
          <Space split={<Divider type="vertical" style={{ background: 'rgba(255,255,255,0.1)' }} />}>
            <Link to="/privacy" style={{ color: 'rgba(255,255,255,0.45)' }}>
              Privacy Policy
            </Link>
            <Link to="/terms" style={{ color: 'rgba(255,255,255,0.45)' }}>
              Terms of Service
            </Link>
          </Space>
        </Col>
      </Row>
    </AntFooter>
  );
};

export default Footer;