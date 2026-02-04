import React, { useState, useEffect } from 'react';
import { faker } from '@faker-js/faker';
import { useParams } from 'react-router-dom';
import { Card, Descriptions, Tag, Space, Row, Col, Modal, message } from 'antd';
import CustomButton from '../components/CustomButton';
import { 
  EditOutlined, 
  ClockCircleOutlined, 
  ExclamationCircleOutlined, 
  BellOutlined,
  HeartOutlined,
  HeartFilled
} from '@ant-design/icons';
import { WiSunset } from 'react-icons/wi';
import { CiSun } from 'react-icons/ci';
import { MdSunnySnowing } from 'react-icons/md';
import { TbSunset2 } from 'react-icons/tb';
import { IoMoonSharp } from 'react-icons/io5';  // for Jummah (special)
import MosqueRegistrationForm from '../components/MosqueRegistrationForm';
import type { Mosque, MosqueImage } from '../types/types.utils';
import { MosqueFacility, CitiesEnum, SectsEnum } from '../types/enums.utils';
import dayjs from 'dayjs';
import GoogleMapComponent from '../components/GoogleMapComponent';
import MosqueImageCarousel from '../components/MosqueImageCarousel';
import VoteButtons from '../components/VoteButtons';
import { Typography, Tooltip } from 'antd';
import { motion, AnimatePresence } from 'framer-motion';
import { capitalizeWords, capitalizeFirstLetter } from '../utils/text.utils';
import { isMosqueSaved, saveMosque, unsaveMosque } from '../utils/mosque.utils';

const { Text } = Typography;

const generateRandomImages = () => {
  // List of reliable mosque-related image URLs
  const mosqueImageUrls = [
    'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f',
    'https://images.unsplash.com/photo-1585108718981-630069c4e415',
    'https://images.unsplash.com/photo-1542715234-4bafb6b2b7d3',
    'https://images.unsplash.com/photo-1519817914152-22d216bb9170',
    'https://images.unsplash.com/photo-1545477330-ac902ff1b220',
    'https://images.unsplash.com/photo-1562979314-bee7453e911c',
    'https://images.unsplash.com/photo-1616432043562-3671ea2e5242',
    'https://images.unsplash.com/photo-1560155103-9d077d33cee6',
    'https://images.unsplash.com/photo-1626263020770-e6acc801e340',
    'https://images.unsplash.com/photo-1633505650701-6104c4fc72c2'
  ];

  // Shuffle array and take 3-6 images
  const shuffled = [...mosqueImageUrls].sort(() => 0.5 - Math.random());
  const numImages = Math.floor(Math.random() * 4) + 3; // 3-6 images
  const selectedUrls = shuffled.slice(0, numImages);

  return selectedUrls.map((url, i) => ({
    id: faker.string.uuid(),
    // Add quality parameters to Unsplash URLs
    url: `${url}?q=85&w=1200&h=800&fit=crop&crop=edges`,
    isCover: i === 0 // First image is cover
  }));
};

const MosqueDetail: React.FC = () => {
  const { id } = useParams();
  const [isEditRequestModalVisible, setIsEditRequestModalVisible] = useState(false);
  const [isSaved, setIsSaved] = useState(() => isMosqueSaved(id || ''));
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  const handleNotificationToggle = () => {
    setNotificationsEnabled(prev => !prev);
  };
  const [mosqueData, setMosqueData] = useState<Mosque>({
    id: '1',
    name: 'Central Mosque',
    address: '123 Main Street',
    city: CitiesEnum.KARACHI,
    distance: '1.2',
    sect: SectsEnum.SUNNI,
    capacity: 500,
    prayerTimes: {
      fajr: dayjs().set('hour', 5).set('minute', 30).valueOf(),
      zuhr: dayjs().set('hour', 13).set('minute', 30).valueOf(),
      asr: dayjs().set('hour', 16).set('minute', 45).valueOf(),
      maghrib: dayjs().set('hour', 19).set('minute', 15).valueOf(),
      isha: dayjs().set('hour', 20).set('minute', 45).valueOf(),
      jummah: dayjs().set('hour', 13).set('minute', 30).valueOf()
    },
    facilities: [
      MosqueFacility.PARKING,
      MosqueFacility.FEMALE_SECTION,
      MosqueFacility.WHEELCHAIR_ACCESS,
      MosqueFacility.WUDU_AREA
    ],
    location: {
      lat: 24.8607,
      lng: 67.0011
    },
    upvotes: 25,
    downvotes: 3,
    images: []
  });

  useEffect(() => {
    // Load random images when component mounts
    setMosqueData(prev => ({
      ...prev,
      images: generateRandomImages()
    }));
  }, []);

  const handleImagesChange = (newImages: MosqueImage[]) => {
    setMosqueData(prev => ({
      ...prev,
      images: newImages
    }));
  };

  const handleVote = (voteType: 'up' | 'down') => {
    setMosqueData(prev => ({
      ...prev,
      upvotes: voteType === 'up' ? prev.upvotes + 1 : prev.upvotes,
      downvotes: voteType === 'down' ? prev.downvotes + 1 : prev.downvotes
    }));
  };

  return (
    <div style={{ padding: '24px', maxWidth: '1400px', margin: '0 auto' }}>
      <Row gutter={[16, 16]} align="middle" style={{ marginBottom: '24px' }}>
        <Col xs={24} sm={24} md={12}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '16px',
            flexWrap: 'wrap'
          }}>
            <h1 style={{ 
              margin: 0, 
              fontSize: '24px', 
              fontWeight: 600,
              wordBreak: 'break-word'
            }}>{mosqueData.name}</h1>
            <VoteButtons
              initialUpvotes={mosqueData.upvotes}
              initialDownvotes={mosqueData.downvotes}
              onVote={handleVote}
            />
          </div>
        </Col>
        <Col xs={24} sm={24} md={12}>
          <Space wrap style={{ 
            width: '100%', 
            justifyContent: 'flex-end',
            gap: '8px'
          }}>
                      <Space>
            <Tooltip title={isSaved ? "Remove from Saved" : "Save Mosque"}>
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  if (isSaved) {
                    unsaveMosque(mosqueData.id);
                    setIsSaved(false);
                    message.success("Removed from saved mosques");
                  } else {
                    saveMosque(mosqueData);
                    setIsSaved(true);
                    message.success("Added to saved mosques");
                  }
                }}
                style={{ cursor: 'pointer' }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={isSaved ? 'saved' : 'unsaved'}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <CustomButton
                      variant={isSaved ? "primary" : "secondary"}
                      icon={isSaved ? <HeartFilled /> : <HeartOutlined />}
                      style={{ 
                        background: isSaved ? '#ff4d4f' : undefined,
                        borderColor: isSaved ? '#ff4d4f' : undefined,
                        minWidth: '40px',
                        width: '40px',
                        height: '40px',
                        padding: 0,
                        borderRadius: '50%'
                      }}
                    >{''}</CustomButton>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </Tooltip>

            <Tooltip title="Enable Prayer Notifications">
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleNotificationToggle}
                style={{ cursor: 'pointer' }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={notificationsEnabled ? 'enabled' : 'disabled'}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <CustomButton
                      variant={notificationsEnabled ? "primary" : "secondary"}
                      icon={<BellOutlined />}
                      style={{ 
                        minWidth: '40px',
                        width: '40px',
                        height: '40px',
                        padding: 0,
                        borderRadius: '50%'
                      }}
                    >{''}</CustomButton>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </Tooltip>
          </Space>
            <CustomButton
              icon={<EditOutlined />}
            >
              Edit Mosque
            </CustomButton>
            <CustomButton 
              variant="secondary"
              icon={<ExclamationCircleOutlined />}
              onClick={() => setIsEditRequestModalVisible(true)}
            >
              Request Edit
            </CustomButton>
          </Space>
        </Col>
      </Row>
      <Card 
        title={
          <Space>
            <ClockCircleOutlined />
            <Text strong style={{ fontSize: '18px' }}>Prayer Times</Text>
          </Space>
        }
        style={{ marginBottom: '24px' }}
      >
        <Row gutter={[16, 16]}>
          {[
            { 
              name: 'Jummah', 
              time: dayjs(mosqueData.prayerTimes.jummah).format('h:mm A'), 
              isSpecial: true,
              icon: <CiSun size={32} style={{ color: '#1890ff' }} />,
              description: 'Weekly congregation'
            },
            { 
              name: 'Fajr', 
              time: dayjs(mosqueData.prayerTimes.fajr).format('h:mm A'),
              icon: <WiSunset size={32} style={{ color: '#ffa940' }} />,
              description: 'Dawn prayer'
            },
            { 
              name: 'Zuhr', 
              time: dayjs(mosqueData.prayerTimes.zuhr).format('h:mm A'),
              icon: <CiSun size={32} style={{ color: '#faad14' }} />,
              description: 'Noon prayer'
            },
            { 
              name: 'Asr', 
              time: dayjs(mosqueData.prayerTimes.asr).format('h:mm A'),
              icon: <MdSunnySnowing size={32} style={{ color: '#73d13d' }} />,
              description: 'Afternoon prayer'
            },
            { 
              name: 'Maghrib', 
              time: dayjs(mosqueData.prayerTimes.maghrib).format('h:mm A'),
              icon: <TbSunset2 size={32} style={{ color: '#ff7a45' }} />,
              description: 'Sunset prayer'
            },
            { 
              name: 'Isha', 
              time: dayjs(mosqueData.prayerTimes.isha).format('h:mm A'),
              icon: <IoMoonSharp size={32} style={{ color: '#722ed1' }} />,
              description: 'Night prayer'
            },
          ].map((prayer) => (
            <Col xs={12} sm={12} md={8} lg={4} key={prayer.name}>
              <div
                style={{
                  border: prayer.isSpecial ? '2px solid #1890ff' : '1px solid #f0f0f0',
                  borderRadius: '12px',
                  padding: '12px',
                  background: prayer.isSpecial 
                    ? 'linear-gradient(135deg, #e6f7ff 0%, #f0f9ff 100%)'
                    : 'linear-gradient(to bottom, #fff 0%, #fafafa 100%)',
                  height: '100%',
                  boxShadow: prayer.isSpecial 
                    ? '0 4px 12px rgba(24,144,255,0.1)'
                    : '0 2px 8px rgba(0,0,0,0.05)',
                  transition: 'all 0.3s ease',
                  cursor: 'default',
                  transform: 'translateY(0)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = prayer.isSpecial 
                    ? '0 6px 16px rgba(24,144,255,0.15)'
                    : '0 4px 12px rgba(0,0,0,0.08)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = prayer.isSpecial 
                    ? '0 4px 12px rgba(24,144,255,0.1)'
                    : '0 2px 8px rgba(0,0,0,0.05)';
                }}
              >
                <div style={{ 
                  display: 'flex', 
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <div style={{ 
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: window.innerWidth <= 576 ? '24px' : '32px',
                    height: window.innerWidth <= 576 ? '24px' : '32px'
                  }}>
                    {React.cloneElement(prayer.icon, {
                      style: {
                        ...prayer.icon.props.style,
                        fontSize: window.innerWidth <= 576 ? '20px' : '32px'
                      }
                    })}
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <Text
                      style={{
                        fontSize: window.innerWidth <= 576 ? '14px' : '16px',
                        fontWeight: 500,
                        color: prayer.isSpecial ? '#1890ff' : '#8c8c8c',
                        letterSpacing: '0.5px',
                        textTransform: 'uppercase',
                        display: 'block',
                        marginBottom: '2px'
                      }}
                    >
                      {prayer.name}
                    </Text>
                    <Text
                      style={{
                        fontSize: window.innerWidth <= 576 ? '20px' : '28px',
                        fontWeight: prayer.isSpecial ? 700 : 600,
                        color: prayer.isSpecial ? '#1890ff' : '#262626',
                        fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
                        display: 'block',
                        marginBottom: '2px'
                      }}
                    >
                      {prayer.time}
                    </Text>
                    <Text 
                      type="secondary" 
                      style={{ 
                        display: window.innerWidth <= 576 ? 'none' : 'block',
                        fontSize: '13px',
                        fontWeight: 500,
                        color: prayer.isSpecial ? '#1890ff' : '#8c8c8c',
                        opacity: 0.8
                      }}
                    >
                      {prayer.description}
                    </Text>
                  </div>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Card>

      {/* Basic Information and Location */}
      <Row gutter={[24, 24]} style={{ marginBottom: '24px' }}>
        {/* Basic Information */}
        <Col xs={24} lg={12}>
          <Card 
            title="Basic Information"
            style={{ height: '100%' }}
          >
            <Descriptions 
              column={{ xs: 1, sm: 2, md: 1, lg: 2 }} 
              layout="vertical"
              size="small"
            >
              <Descriptions.Item label="Address">{capitalizeWords(mosqueData.address)}</Descriptions.Item>
              <Descriptions.Item label="City">{capitalizeWords(mosqueData.city)}</Descriptions.Item>
              <Descriptions.Item label="Sect">
                <Tag color="blue">{capitalizeFirstLetter(mosqueData.sect)}</Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Capacity">{mosqueData.capacity} people</Descriptions.Item>
              <Descriptions.Item label="Facilities" span={2}>
                <Space wrap size={[0, 8]}>
                  {mosqueData.facilities.map((facility, index) => (
                    <Tag key={index} color="green">{facility}</Tag>
                  ))}
                </Space>
              </Descriptions.Item>
            </Descriptions>
          </Card>
        </Col>

        {/* Location */}
        <Col xs={24} lg={12}>
          <Card 
            title="Location"
            style={{ height: '100%' }}
          >
            <div style={{ height: '300px', borderRadius: '8px', overflow: 'hidden' }}>
              <GoogleMapComponent
                location={mosqueData.location}
                height="300px"
              />
            </div>
          </Card>
        </Col>
      </Row>

      {/* Image Gallery */}
      {mosqueData.images.length > 0 && (
        <Row gutter={[24, 24]}>
          <Col xs={24}>
            <Card title="Photos">
              <MosqueImageCarousel images={mosqueData.images} />
            </Card>
          </Col>
        </Row>
      )}

      <Modal
        title="Request Edit for Mosque Information"
        open={isEditRequestModalVisible}
        onCancel={() => setIsEditRequestModalVisible(false)}
        footer={null}
        width={1000}
      >
        <MosqueRegistrationForm
          initialData={{
            name: capitalizeWords(mosqueData.name),
            address: capitalizeWords(mosqueData.address),
            city: mosqueData.city,
            jummaTime: mosqueData.prayerTimes.jummah,
            fajarTime: mosqueData.prayerTimes.fajr,
            zoharTime: mosqueData.prayerTimes.zuhr,
            asarTime: mosqueData.prayerTimes.asr,
            maghribTime: mosqueData.prayerTimes.maghrib,
            ishaTime: mosqueData.prayerTimes.isha,
            sect: mosqueData.sect,
            facilities: {
              femaleSection: mosqueData.facilities.includes(MosqueFacility.FEMALE_SECTION),
              carParking: mosqueData.facilities.includes(MosqueFacility.PARKING),
              madrassah: mosqueData.facilities.includes(MosqueFacility.MADRASSAH),
              wheelchair: mosqueData.facilities.includes(MosqueFacility.WHEELCHAIR_ACCESS),
              airConditioner: mosqueData.facilities.includes(MosqueFacility.AIR_CONDITIONING),
              waterDispenser: mosqueData.facilities.includes(MosqueFacility.WATER_DISPENSER),
              nikkahKhwan: mosqueData.facilities.includes(MosqueFacility.NIKKAH_SERVICE),
              library: mosqueData.facilities.includes(MosqueFacility.LIBRARY),
              wuduArea: mosqueData.facilities.includes(MosqueFacility.WUDU_AREA),
              shoesRack: mosqueData.facilities.includes(MosqueFacility.SHOE_RACKS),
              generator: mosqueData.facilities.includes(MosqueFacility.GENERATOR)
            },
            images: mosqueData.images
          }}
          onSubmit={async (values) => {
            try {
              // Here you would typically make an API call to submit the edit request
              console.log('Edit request submitted:', values);
              message.success('Edit request submitted successfully');
              setIsEditRequestModalVisible(false);
            } catch (error) {
              message.error('Failed to submit edit request');
            }
          }}
          submitButtonText="Submit Edit Request"
          isEditMode={true}
        />
      </Modal>
    </div>
  );
};

export default MosqueDetail;