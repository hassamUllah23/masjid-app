import React from 'react';
import { Card, Skeleton, Row, Col } from 'antd';

interface MosqueListSkeletonProps {
  count?: number;
}

const MosqueListSkeleton: React.FC<MosqueListSkeletonProps> = ({ count = 12 }) => {
  return (
    <Row gutter={[24, 24]}>
      {Array.from({ length: count }).map((_, index) => (
        <Col xs={24} sm={12} lg={8} key={index}>
          <Card
            style={{ width: '100%' }}
            cover={
              <div style={{ height: '140px', background: '#f0f2f5' }} />
            }
          >
            <Skeleton active paragraph={{ rows: 4 }} />
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default MosqueListSkeleton;