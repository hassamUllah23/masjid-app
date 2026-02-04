import React from 'react';
import { Typography, Button, Row, Col, Space, Card } from 'antd';
import { useNavigate } from 'react-router-dom';
import MosqueList from './MosqueList';
import { 
  PRIMARY_GRADIENT,
  TEXT_WHITE,
  BG_LIGHT 
} from '../utils/colors';

const { Title, Paragraph } = Typography;

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div>
      {/* Hero Section */}
      <div style={{
        background: PRIMARY_GRADIENT,
        padding: '80px 24px',
        textAlign: 'center',
        color: TEXT_WHITE
      }}>
        <Row justify="center">
          <Col xs={24} md={16} lg={12}>
            <Title style={{ color: TEXT_WHITE, marginBottom: '24px' }}>
              Find Mosques Near You
            </Title>
            <Paragraph style={{ color: TEXT_WHITE, fontSize: '18px', marginBottom: '32px' }}>
              Discover nearby mosques, prayer times, and facilities. Join our community to contribute and stay connected.
            </Paragraph>
            <Space size="large">
              <Button type="primary" size="large" ghost onClick={() => navigate('/register-mosque')}>
                Register a Mosque
              </Button>
              <Button type="primary" size="large" onClick={() => navigate('/user-registration')}>
                Join Now
              </Button>
            </Space>
          </Col>
        </Row>
      </div>

      {/* Features Section */}
      <div style={{ padding: '64px 24px', background: BG_LIGHT }}>
        <Row gutter={[24, 24]} justify="center">
          <Col xs={24} md={8}>
            <Card style={{ height: '100%', textAlign: 'center' }}>
              <Title level={4}>Find Prayer Times</Title>
              <Paragraph>
                Get accurate prayer times for mosques in your area
              </Paragraph>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card style={{ height: '100%', textAlign: 'center' }}>
              <Title level={4}>Explore Facilities</Title>
              <Paragraph>
                View available facilities and amenities at each mosque
              </Paragraph>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card style={{ height: '100%', textAlign: 'center' }}>
              <Title level={4}>Community Updates</Title>
              <Paragraph>
                Stay informed about mosque events and announcements
              </Paragraph>
            </Card>
          </Col>
        </Row>
      </div>

      {/* Mosque Listing Section */}
      <div style={{ padding: '64px 0' }}>
        <Title level={2} style={{ textAlign: 'center', marginBottom: '48px' }}>
          Mosques Near You
        </Title>
        <MosqueList />
      </div>
    </div>
  );
};

export default LandingPage;