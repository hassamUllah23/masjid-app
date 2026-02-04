import React, { useState, useEffect } from 'react';
import { Typography, Empty, Row, Col, Skeleton } from 'antd';
import { useNavigate } from 'react-router-dom';
import AnimatedMosqueCard from '../components/AnimatedMosqueCard';
import MosqueListSkeleton from '../components/MosqueListSkeleton';
import type { Mosque } from '../types/types.utils';
import { motion } from 'framer-motion';

const { Title } = Typography;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const SavedMosques: React.FC = () => {
  const navigate = useNavigate();
  const [savedMosques, setSavedMosques] = useState<Mosque[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Replace with actual API call
    const fetchSavedMosques = async () => {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // For now, get from localStorage
        const saved = localStorage.getItem('savedMosques');
        if (saved) {
          setSavedMosques(JSON.parse(saved));
        }
      } catch (error) {
        console.error('Error fetching saved mosques:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSavedMosques();
  }, []);

  const handleUnsaveMosque = (mosqueId: string) => {
    // Remove from saved mosques
    const updatedMosques = savedMosques.filter(mosque => mosque.id !== mosqueId);
    setSavedMosques(updatedMosques);
    
    // Update localStorage
    localStorage.setItem('savedMosques', JSON.stringify(updatedMosques));
  };

  if (loading) {
    return (
      <div style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <Title 
            level={2} 
            style={{ marginBottom: '40px' }}
          >
            <Skeleton.Button 
              active 
              size="large" 
              style={{ 
                width: '200px',
                height: '38px'
              }} 
            />
          </Title>
          <MosqueListSkeleton count={8} />
        </div>
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      style={{ padding: '80px 24px' }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <Title 
          level={2} 
          style={{ 
            marginBottom: '40px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px' 
          }}
        >
          Saved Mosques
          <span style={{ 
            fontSize: '16px',
            color: '#8c8c8c',
            fontWeight: 'normal'
          }}>
            ({savedMosques.length})
          </span>
        </Title>

        {savedMosques.length > 0 ? (
          <Row gutter={[24, 24]}>
            {savedMosques.map((mosque, index) => (
              <Col xs={24} sm={12} md={8} lg={6} key={mosque.id}>
                <AnimatedMosqueCard
                  mosque={mosque}
                  onClick={() => navigate(`/mosque/${mosque.id}`)}
                  index={index}
                  isSaved={true}
                  onSave={(id) => handleUnsaveMosque(id)}
                  votes={{
                    upvotes: mosque.upvotes,
                    downvotes: mosque.downvotes
                  }}
                />
              </Col>
            ))}
          </Row>
        ) : (
          <Empty
            description={
              <div style={{ maxWidth: '300px', margin: '0 auto' }}>
                <Title level={4} style={{ marginBottom: '8px' }}>
                  No saved mosques yet
                </Title>
                <Typography.Text type="secondary">
                  Start saving mosques by clicking the heart icon on any mosque card or detail page
                </Typography.Text>
              </div>
            }
            style={{ 
              margin: '80px 0',
              padding: '40px',
              background: '#fafafa',
              borderRadius: '12px'
            }}
          />
        )}
      </div>
    </motion.div>
  );
};

export default SavedMosques;