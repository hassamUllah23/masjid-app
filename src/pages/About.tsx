import React from 'react';
import { Typography, Row, Col, Card, Space, Divider } from 'antd';
import { TeamOutlined, AimOutlined, SafetyCertificateOutlined } from '@ant-design/icons';
import PageTransition from '../components/PageTransition';

const { Title, Paragraph, Text } = Typography;

const About: React.FC = () => {
  return (
    <PageTransition>
      <div style={{ padding: '48px 24px' }}>
        <Row justify="center">
          <Col xs={24} md={20} lg={16}>
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <Title level={1}>About Masjid Finder</Title>
              <Paragraph style={{ fontSize: '18px', color: '#666' }}>
                Connecting Muslims with mosques and strengthening our community through technology
              </Paragraph>
            </div>

            <Row gutter={[32, 32]} style={{ marginBottom: '64px' }}>
              <Col xs={24} md={8}>
                <Card
                  style={{ height: '100%', textAlign: 'center' }}
                  bodyStyle={{ padding: '32px 24px' }}
                >
                  <Space direction="vertical" size={16} style={{ width: '100%' }}>
                    <AimOutlined style={{ fontSize: '36px', color: '#1890ff' }} />
                    <Title level={4}>Our Mission</Title>
                    <Text>
                      To make it easier for Muslims to find and connect with mosques, ensuring accurate prayer times and facility information.
                    </Text>
                  </Space>
                </Card>
              </Col>
              <Col xs={24} md={8}>
                <Card
                  style={{ height: '100%', textAlign: 'center' }}
                  bodyStyle={{ padding: '32px 24px' }}
                >
                  <Space direction="vertical" size={16} style={{ width: '100%' }}>
                    <TeamOutlined style={{ fontSize: '36px', color: '#1890ff' }} />
                    <Title level={4}>Community First</Title>
                    <Text>
                      Building bridges between mosques and worshippers, fostering a stronger Islamic community.
                    </Text>
                  </Space>
                </Card>
              </Col>
              <Col xs={24} md={8}>
                <Card
                  style={{ height: '100%', textAlign: 'center' }}
                  bodyStyle={{ padding: '32px 24px' }}
                >
                  <Space direction="vertical" size={16} style={{ width: '100%' }}>
                    <SafetyCertificateOutlined style={{ fontSize: '36px', color: '#1890ff' }} />
                    <Title level={4}>Trust & Accuracy</Title>
                    <Text>
                      Committed to providing verified and up-to-date information about mosques and prayer times.
                    </Text>
                  </Space>
                </Card>
              </Col>
            </Row>

            <Divider />

            <div style={{ marginBottom: '48px' }}>
              <Title level={2}>Our Story</Title>
              <Paragraph style={{ fontSize: '16px', lineHeight: '1.8' }}>
                Masjid Finder was born from a simple need: making it easier for Muslims to find accurate prayer times and mosque information. We understand the challenges of finding a mosque in unfamiliar areas or getting updated prayer times during traveling.
              </Paragraph>
              <Paragraph style={{ fontSize: '16px', lineHeight: '1.8' }}>
                Our platform brings together technology and community needs, creating a reliable resource for Muslims worldwide. We work closely with mosque administrators to ensure information accuracy and help mosques better serve their communities.
              </Paragraph>
            </div>

            <div style={{ marginBottom: '48px' }}>
              <Title level={2}>How We Help</Title>
              <Row gutter={[24, 24]}>
                <Col xs={24} md={8}>
                  <Title level={4}>For Worshippers</Title>
                  <ul style={{ paddingLeft: '20px' }}>
                    <li>Find nearby mosques easily</li>
                    <li>Get accurate prayer times</li>
                    <li>View mosque facilities</li>
                    <li>Navigate to mosques</li>
                    <li>Community reviews and feedback</li>
                  </ul>
                </Col>
                <Col xs={24} md={8}>
                  <Title level={4}>For Mosques</Title>
                  <ul style={{ paddingLeft: '20px' }}>
                    <li>Manage mosque information</li>
                    <li>Update prayer times</li>
                    <li>Announce special events</li>
                    <li>Connect with community</li>
                    <li>Facility management</li>
                  </ul>
                </Col>
                <Col xs={24} md={8}>
                  <Title level={4}>For Community</Title>
                  <ul style={{ paddingLeft: '20px' }}>
                    <li>Strengthen local bonds</li>
                    <li>Share knowledge</li>
                    <li>Organize events</li>
                    <li>Build connections</li>
                    <li>Support each other</li>
                  </ul>
                </Col>
              </Row>
            </div>

            <Divider />

            <div style={{ textAlign: 'center', marginTop: '48px' }}>
              <Title level={2}>Join Our Community</Title>
              <Paragraph style={{ fontSize: '16px', marginBottom: '24px' }}>
                Whether you're a mosque administrator or a worshipper, join us in building a stronger, more connected Muslim community.
              </Paragraph>
            </div>
          </Col>
        </Row>
      </div>
    </PageTransition>
  );
};

export default About;