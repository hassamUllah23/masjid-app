import React from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { Card, Typography, Tag, Space, Tooltip } from "antd";
import {
  EnvironmentOutlined,
  ClockCircleOutlined,
  UserOutlined,
  AppstoreOutlined,
  HeartOutlined,
  HeartFilled,
} from "@ant-design/icons";
import { TbArrowBigUpFilled, TbArrowBigDownFilled } from "react-icons/tb";
import type { Mosque } from "../types/types.utils";
import { getNextPrayer, isJummahTime } from "../utils/prayer.utils";

const { Title, Text } = Typography;

interface AnimatedMosqueCardProps {
  mosque: Mosque;
  onClick: () => void;
  index: number;
  votes?: {
    upvotes: number;
    downvotes: number;
  };
  onSave?: (mosqueId: string, isSaved: boolean) => void;
  isSaved?: boolean;
}

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: index * 0.1,
      duration: 0.4,
      ease: [0.61, 1, 0.88, 1],
    },
  }),
};

const AnimatedMosqueCard: React.FC<AnimatedMosqueCardProps> = ({
  mosque,
  onClick,
  index,
  votes = { upvotes: 0, downvotes: 0 },
  onSave,
  isSaved = false,
}) => {
  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      custom={index}
      whileHover={{
        y: -5,
        transition: { duration: 0.2 },
      }}
      whileTap={{ scale: 0.98 }}
    >
      <Card
        hoverable
        onClick={onClick}
        style={{ height: "100%" }}
        cover={
          <div
            style={{
              height: "140px",
              background: mosque.images?.find((img) => img.isCover)?.url
                ? `url(${mosque.images.find((img) => img.isCover)?.url})`
                : "linear-gradient(135deg, #1890ff 0%, #096dd9 100%)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              padding: "20px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: "rgba(0,0,0,0.4)",
              }}
            />
            <motion.div
              initial={{ scale: 1 }}
              whileHover={{ scale: 1.05 }}
              style={{
                position: "absolute",
                top: "50%",
                left: "0",
                right: "0",
                transform: "translateY(-50%)",
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "0 20px",
              }}
            >
              <Title
                level={3}
                style={{
                  color: "white",
                  margin: 0,
                  marginBottom: "8px",
                  textShadow: "0 2px 4px rgba(0,0,0,0.2)",
                  textAlign: "center",
                  width: "100%",
                }}
              >
                {mosque.name}
              </Title>
              <Text
                style={{
                  color: "rgba(255,255,255,0.85)",
                  fontSize: "14px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "4px",
                }}
              >
                <EnvironmentOutlined />
                {mosque.address}
              </Text>
            </motion.div>
          </div>
        }
        bodyStyle={{ padding: "20px" }}
      >
        <Space direction="vertical" size={16} style={{ width: "100%" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              {mosque.sect && (
                <Tag
                  color="blue"
                  style={{ margin: 0, textTransform: "capitalize" }}
                >
                  {mosque.sect}
                </Tag>
              )}
              <Tag color="green" style={{ margin: 0 }}>
                {mosque.distance} away
              </Tag>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                    color: "#52c41a",
                  }}
                >
                  <TbArrowBigUpFilled size={16} />
                  {votes.upvotes}
                </span>
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                    color: "#ff4d4f",
                  }}
                >
                  <TbArrowBigDownFilled size={16} />
                  {votes.downvotes}
                </span>
              </div>
              {onSave && (
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSave(mosque.id, !isSaved);
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  <Tooltip title={isSaved ? "Remove from Saved" : "Save Mosque"}>
                    {isSaved ? (
                      <HeartFilled style={{ fontSize: '18px', color: '#ff4d4f' }} />
                    ) : (
                      <HeartOutlined style={{ fontSize: '18px' }} />
                    )}
                  </Tooltip>
                </motion.div>
              )}
            </div>
          </div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            style={{
              background: "linear-gradient(to right, #f0f5ff, #e6f7ff)",
              padding: "12px",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <div
              style={{
                background: "#1890ff",
                borderRadius: "50%",
                width: "40px",
                height: "40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ClockCircleOutlined
                style={{ color: "white", fontSize: "20px" }}
              />
            </div>
            <div>
              <Text type="secondary" style={{ fontSize: "13px" }}>
                Next Prayer
              </Text>
              {isJummahTime(mosque.prayerTimes.jummah) ? (
                <Text strong style={{ display: "block", fontSize: "16px", color: "#1890ff" }}>
                  Jummah • {mosque.prayerTimes.jummah}
                </Text>
              ) : (
                <Text strong style={{ display: "block", fontSize: "16px" }}>
                  {getNextPrayer(mosque.prayerTimes).name} • {getNextPrayer(mosque.prayerTimes).time}
                  <Text type="secondary" style={{ fontSize: "13px", marginLeft: "8px" }}>
                    (in {getNextPrayer(mosque.prayerTimes).remainingTime})
                  </Text>
                </Text>
              )}
            </div>
          </motion.div>

          <div style={{ display: "flex", gap: "16px" }}>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "4px",
                }}
              >
                <UserOutlined style={{ color: "#1890ff" }} />
                <Text type="secondary" style={{ fontSize: "13px" }}>
                  Capacity
                </Text>
              </div>
              <Text strong>{mosque.capacity} people</Text>
            </div>
            <div style={{ width: "1px", background: "#f0f0f0" }} />
            <div style={{ flex: 1 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "4px",
                }}
              >
                <AppstoreOutlined style={{ color: "#1890ff" }} />
                <Text type="secondary" style={{ fontSize: "13px" }}>
                  Facilities
                </Text>
              </div>
              <Text strong>{mosque.facilities.length}</Text>
            </div>
          </div>

          <motion.div style={{ marginTop: "8px" }} whileHover={{ scale: 1.02 }}>
            <Space size={[4, 8]} wrap>
              {mosque.facilities
                .slice(0, 3)
                .map((facility: string, index: number) => (
                  <Tag
                    key={index}
                    style={{
                      margin: 0,
                      background: "transparent",
                      border: "1px solid #1890ff",
                      color: "#1890ff",
                    }}
                  >
                    {facility}
                  </Tag>
                ))}
              {mosque.facilities.length > 3 && (
                <Tooltip
                  title={
                    <div style={{ textAlign: "left" }}>
                      {mosque.facilities.slice(3).map((facility, idx) => (
                        <div key={idx}>{facility}</div>
                      ))}
                    </div>
                  }
                >
                  <Tag style={{ margin: 0, cursor: "help" }}>
                    +{mosque.facilities.length - 3} more
                  </Tag>
                </Tooltip>
              )}
            </Space>
          </motion.div>
        </Space>
      </Card>
    </motion.div>
  );
};

export default AnimatedMosqueCard;
