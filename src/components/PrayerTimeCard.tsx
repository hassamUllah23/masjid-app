import React from 'react';
import { motion } from 'framer-motion';
import { Typography } from 'antd';
import VoteButtons from './VoteButtons';

const { Text } = Typography;

interface PrayerTimeCardProps {
  name: string;
  time: string;
  isSpecial?: boolean;
  votes: {
    upvotes: number;
    downvotes: number;
  };
  onVote: (fieldId: string, voteType: 'up' | 'down') => void;
}

const PrayerTimeCard: React.FC<PrayerTimeCardProps> = ({
  name,
  time,
  isSpecial = false,
  votes,
  onVote,
}) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
      style={{
        border: isSpecial ? '2px solid #1890ff' : '1px solid #f0f0f0',
        borderRadius: '12px',
        padding: '16px',
        background: isSpecial ? 'linear-gradient(135deg, #e6f7ff 0%, #f0f9ff 100%)' : '#fff',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
      }}
    >
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'flex-start'
      }}>
        <div>
          <Text
            style={{
              fontSize: '14px',
              color: isSpecial ? '#1890ff' : '#8c8c8c',
              display: 'block',
              marginBottom: '4px',
            }}
          >
            {name}
          </Text>
          <Text
            style={{
              fontSize: '24px',
              fontWeight: isSpecial ? 600 : 500,
              color: isSpecial ? '#1890ff' : '#262626',
            }}
          >
            {time}
          </Text>
        </div>
        <VoteButtons
          fieldId={`prayerTime_${name.toLowerCase()}`}
          initialUpvotes={votes.upvotes}
          initialDownvotes={votes.downvotes}
          onVote={onVote}
        />
      </div>
      {isSpecial && (
        <Text type="secondary" style={{ fontSize: '12px', marginTop: '-4px' }}>
          Weekly congregation prayer
        </Text>
      )}
    </motion.div>
  );
};

export default PrayerTimeCard;