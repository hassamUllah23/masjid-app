import React from 'react';
import { Card, Row, Col, Input, Button, Space, Typography } from 'antd';
import { SearchOutlined, EnvironmentOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Title, Text } = Typography;

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  const nearbyMosques = [
    {
      id: '1',
      name: 'Central Mosque',
      address: '123 Main Street, New York',
      nextPrayer: 'Asar',
      nextPrayerTime: '04:45 PM',
      distance: '0.5 km'
    },
    {
      id: '2',
      name: 'Islamic Center',
      address: '456 Park Avenue, New York',
      nextPrayer: 'Asar',
      nextPrayerTime: '04:45 PM',
      distance: '1.2 km'
    },
    {
      id: '3',
      name: 'Community Masjid',
      address: '789 Broadway, New York',
      nextPrayer: 'Asar',
      nextPrayerTime: '04:45 PM',
      distance: '2.0 km'
    }
  ];

  return (
    <div style={{ padding: '24px' }}>
      {/* Hero Section */}
      <div style={{ 
        textAlign: 'center', 
        marginBottom: '48px',
        background: 'linear-gradient(135deg, #1890ff 0%, #096dd9 100%)',
        padding: '48px 24px',
        borderRadius: '16px',
        color: 'white'
      }}>
        <Title level={1} style={{ color: 'white', marginBottom: '24px' }}>
          Find Mosques Near You
        </Title>
        <Text style={{ color: 'white', fontSize: '18px', display: 'block', marginBottom: '32px' }}>
          Discover nearby mosques and prayer timings in your area
        </Text>
        <Row justify="center">
          <Col xs={24} sm={16} md={12}>
            <Space.Compact style={{ width: '100%' }}>
              <Input 
                size="large"
                placeholder="Enter your location" 
                prefix={<EnvironmentOutlined />}
              />
              <Button size="large" type="primary">
                Find Mosques
              </Button>
            </Space.Compact>
          </Col>
        </Row>
      </div>

      {/* Nearby Mosques Section */}
      <div style={{ marginBottom: '48px' }}>
        <Title level={2} style={{ marginBottom: '24px' }}>Nearby Mosques</Title>
        <Row gutter={[24, 24]}>
          {nearbyMosques.map(mosque => (
            <Col xs={24} sm={12} lg={8} key={mosque.id}>
              <Card
                hoverable
                onClick={() => navigate(`/mosque/${mosque.id}`)}
                style={{ height: '100%' }}
              >
                <div style={{ marginBottom: '16px' }}>
                  <Title level={4} style={{ marginBottom: '8px' }}>{mosque.name}</Title>
                  <Text type="secondary" style={{ display: 'block' }}>
                    <EnvironmentOutlined style={{ marginRight: '8px' }} />
                    {mosque.address}
                  </Text>
                </div>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: '#f5f5f5',
                  padding: '12px',
                  borderRadius: '8px'
                }}>
                  <div>
                    <Text type="secondary">Next Prayer</Text>
                    <Text strong style={{ display: 'block' }}>
                      {mosque.nextPrayer} • {mosque.nextPrayerTime}
                    </Text>
                  </div>
                  <Text type="secondary">{mosque.distance}</Text>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      {/* Quick Actions */}
      <Row gutter={[24, 24]}>
        <Col xs={24} md={12}>
          <Card
            hoverable
            onClick={() => navigate('/mosque-list')}
            style={{ textAlign: 'center', background: '#f0f5ff' }}
          >
            <Title level={3}>View All Mosques</Title>
            <Text>Browse complete list of mosques in your city</Text>
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card
            hoverable
            style={{ textAlign: 'center', background: '#f6ffed' }}
            onClick={() => window.open('https://www.google.com/maps', '_blank')}
          >
            <Title level={3}>Open in Maps</Title>
            <Text>View mosques on an interactive map</Text>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;