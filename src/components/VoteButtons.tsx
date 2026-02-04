import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button, Space, Tooltip } from 'antd';
import { TbArrowBigUpFilled, TbArrowBigDownFilled } from 'react-icons/tb';

interface VoteButtonsProps {
  initialUpvotes?: number;
  initialDownvotes?: number;
  onVote: (voteType: 'up' | 'down') => void;
}

const VoteButtons: React.FC<VoteButtonsProps> = ({
  initialUpvotes = 0,
  initialDownvotes = 0,
  onVote,
}) => {
  const [userVote, setUserVote] = useState<'up' | 'down' | null>(null);
  const [upvotes, setUpvotes] = useState(initialUpvotes);
  const [downvotes, setDownvotes] = useState(initialDownvotes);

  const handleVote = (voteType: 'up' | 'down') => {
    if (userVote === voteType) {
      // User is un-voting
      setUserVote(null);
      if (voteType === 'up') {
        setUpvotes(prev => prev - 1);
      } else {
        setDownvotes(prev => prev - 1);
      }
    } else {
      // User is voting or changing vote
      if (userVote) {
        // Remove previous vote
        if (userVote === 'up') {
          setUpvotes(prev => prev - 1);
        } else {
          setDownvotes(prev => prev - 1);
        }
      }
      
      // Add new vote
      setUserVote(voteType);
      if (voteType === 'up') {
        setUpvotes(prev => prev + 1);
      } else {
        setDownvotes(prev => prev + 1);
      }
    }

    onVote(voteType);
  };

  return (
    <Space size={4} style={{ display: 'inline-flex' }}>
      <Tooltip title="Upvote if mosque information is accurate">
        <Button
          type="text"
          size="large"
          onClick={() => handleVote('up')}
          style={{ 
            padding: '4px 8px',
            height: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}
        >
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            style={{ 
              color: userVote === 'up' ? '#52c41a' : '#8c8c8c',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <TbArrowBigUpFilled size={24} />
          </motion.div>
          <AnimatePresence mode="wait">
            <motion.span
              key={upvotes}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
              style={{ 
                color: userVote === 'up' ? '#52c41a' : '#8c8c8c',
                fontSize: '16px',
                fontWeight: 500
              }}
            >
              {upvotes}
            </motion.span>
          </AnimatePresence>
        </Button>
      </Tooltip>

      <Tooltip title="Downvote if mosque information needs updating">
        <Button
          type="text"
          size="large"
          onClick={() => handleVote('down')}
          style={{ 
            padding: '4px 8px',
            height: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}
        >
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            style={{ 
              color: userVote === 'down' ? '#ff4d4f' : '#8c8c8c',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <TbArrowBigDownFilled size={24} />
          </motion.div>
          <AnimatePresence mode="wait">
            <motion.span
              key={downvotes}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
              style={{ 
                color: userVote === 'down' ? '#ff4d4f' : '#8c8c8c',
                fontSize: '16px',
                fontWeight: 500
              }}
            >
              {downvotes}
            </motion.span>
          </AnimatePresence>
        </Button>
      </Tooltip>
    </Space>
  );
};

export default VoteButtons;