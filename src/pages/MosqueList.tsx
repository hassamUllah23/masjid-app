import React, { useState, useEffect } from 'react';
import { 
  Row, 
  Col, 
  Input, 
  Select, 
  Space, 
  Typography, 
  Button, 
  Empty, 
  Drawer,
  Checkbox,
  Slider,
  Radio,
  Tooltip
} from 'antd';
import { 
  FilterOutlined,
  CloseOutlined
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { mockMosques } from '../data/mockMosques';
import type { Mosque } from '../types/types.utils';
import { CitiesEnum } from '../types/enums.utils';
import AnimatedMosqueCard from '../components/AnimatedMosqueCard';
import MosqueListSkeleton from '../components/MosqueListSkeleton';

const { Title, Text } = Typography;
const { Search } = Input;

const ITEMS_PER_PAGE = 12;

const MosqueList: React.FC = () => {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState('');
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [visibleMosques, setVisibleMosques] = useState<Mosque[]>([]);
  const [displayCount, setDisplayCount] = useState(ITEMS_PER_PAGE);

  interface FilterState {
    sects: string[];
    facilities: string[];
    distance: [number, number];
    capacity: [number, number];
  }

  const [filters, setFilters] = useState<FilterState>({
    sects: [],
    facilities: [],
    distance: [0, 10],
    capacity: [0, 1000],
  });
  const [sortBy, setSortBy] = useState<string>('distance');

  const facilityOptions = [
    { label: 'Parking', value: 'parking' },
    { label: 'Female Section', value: 'femaleSection' },
    { label: 'Wheelchair Access', value: 'wheelchairAccess' },
    { label: 'Wudu Area', value: 'wuduArea' },
    { label: 'Library', value: 'library' },
    { label: 'Madrassah', value: 'madrassah' },
    { label: 'Air Conditioning', value: 'airConditioning' },
    { label: 'Shoe Racks', value: 'shoeRacks' },
    { label: 'Water Dispenser', value: 'waterDispenser' },
    { label: 'Generator Backup', value: 'generator' },
    { label: 'Nikkah Service', value: 'nikkahService' },
  ];

  const cityOptions = Object.values(CitiesEnum).map(city => ({
    label: city,
    value: city
  }));

  const sectOptions = [
    { label: 'Sunni', value: 'sunni' },
    { label: 'Shia', value: 'shia' },
    { label: 'Other', value: 'other' },
  ];

  useEffect(() => {
    // Simulate API loading
    setLoading(true);
    setTimeout(() => {
      setVisibleMosques(mockMosques);
      setLoading(false);
    }, 1500);
  }, []);

  const handleLoadMore = () => {
    setDisplayCount(prev => prev + ITEMS_PER_PAGE);
  };

  const filteredMosques = visibleMosques
    .filter(mosque => 
      mosque.name.toLowerCase().includes(searchText.toLowerCase()) ||
      mosque.address.toLowerCase().includes(searchText.toLowerCase())
    )
    .filter(mosque => !selectedCity || mosque.city === selectedCity)
    .slice(0, displayCount);

  if (loading) {
    return (
      <div style={{ padding: '24px', maxWidth: '1400px', margin: '0 auto' }}>
        <MosqueListSkeleton />
      </div>
    );
  }

  return (
    <div style={{ padding: '24px', maxWidth: '1400px', margin: '0 auto' }}>
      {/* Search and Filter Section */}
      <div style={{ marginBottom: '32px' }}>
        <Row gutter={[16, 16]} align="middle" justify="space-between">
          <Col xs={24} md={8} lg={7}>
            <Select
              size="large"
              placeholder="Select City"
              style={{ width: '100%' }}
              options={cityOptions}
              value={selectedCity}
              onChange={setSelectedCity}
              allowClear
            />
          </Col>
          <Col xs={24} md={8} lg={9}>
            <Search
              size="large"
              placeholder="Search mosques by name..."
              onChange={(e) => setSearchText(e.target.value)}
              style={{ width: '100%' }}
            />
          </Col>
          <Col xs={24} md={8} lg={8} style={{ display: 'flex', gap: '8px' }}>
            <Select
              size="large"
              placeholder="Sort by"
              style={{ flex: 1 }}
              value={sortBy}
              onChange={setSortBy}
              options={[
                { label: 'Distance', value: 'distance' },
                { label: 'Name A-Z', value: 'name' },
                { label: 'Name Z-A', value: 'name-desc' },
                { label: 'Most Upvoted', value: 'upvotes' },
                { label: 'Capacity', value: 'capacity' },
                { label: 'Newest', value: 'newest' },
              ]}
            />
            <Button 
              size="large"
              icon={<FilterOutlined />}
              onClick={() => setIsFilterDrawerOpen(true)}
              type={Object.values(filters).some(val => 
                Array.isArray(val) ? val.length > 0 : val !== null
              ) ? "primary" : "default"}
            >
              Filters
            </Button>
          </Col>
        </Row>
      </div>

      {/* Filter Drawer */}
      <Drawer
        title={
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>Filter Mosques</span>
            <Button 
              type="text" 
              icon={<CloseOutlined />} 
              onClick={() => setIsFilterDrawerOpen(false)}
            />
          </div>
        }
        placement="right"
        width={400}
        open={isFilterDrawerOpen}
        onClose={() => setIsFilterDrawerOpen(false)}
        extra={
          <Space>
            <Button onClick={() => {
              setFilters({
                sects: [],
                facilities: [],
                distance: [0, 10],
                capacity: [0, 1000],
              });
            }}>
              Reset
            </Button>
            <Button type="primary" onClick={() => setIsFilterDrawerOpen(false)}>
              Apply
            </Button>
          </Space>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Sect Filter */}
          <div>
            <Title level={5}>Sect</Title>
            <Radio.Group
              options={sectOptions}
              value={filters.sects}
              onChange={(e) => setFilters({ ...filters, sects: e.target.value })}
            />
          </div>

          {/* Distance Filter */}
          <div>
            <Title level={5}>Distance</Title>
            <Slider
              range
              min={0}
              max={10}
              value={filters.distance}
              onChange={(value) => setFilters({ ...filters, distance: value as [number, number] })}
              marks={{
                0: '0 km',
                5: '5 km',
                10: '10 km'
              }}
            />
          </div>

          {/* Capacity Filter */}
          <div>
            <Title level={5}>Capacity</Title>
            <Slider
              range
              min={0}
              max={1000}
              step={50}
              value={filters.capacity}
              onChange={(value) => setFilters({ ...filters, capacity: value as [number, number] })}
              marks={{
                0: '0',
                500: '500',
                1000: '1000'
              }}
            />
          </div>

          {/* Facilities Filter */}
          <div>
            <Title level={5}>Facilities</Title>
            <Checkbox.Group
              options={facilityOptions}
              value={filters.facilities}
              onChange={(values) => setFilters({ ...filters, facilities: values as string[] })}
            />
          </div>
        </div>
      </Drawer>

      {/* Mosques Grid */}
      {filteredMosques.length > 0 ? (
        <>
          <Row gutter={[24, 24]}>
            {filteredMosques.map((mosque, index) => (
              <Col xs={24} sm={12} md={8} lg={6} xl={6} key={mosque.id}>
                <AnimatedMosqueCard
                  mosque={mosque}
                  onClick={() => navigate(`/mosque/${mosque.id}`)}
                  index={index}
                  votes={{ upvotes: mosque.upvotes, downvotes: mosque.downvotes }}
                />
              </Col>
            ))}
          </Row>
          {displayCount < visibleMosques.length && (
            <div style={{ textAlign: 'center', marginTop: '32px' }}>
              <Button size="large" onClick={handleLoadMore}>
                Load More
              </Button>
            </div>
          )}
        </>
      ) : (
        <Empty
          description="No mosques found"
          style={{ marginTop: '48px' }}
        />
      )}
    </div>
  );
};

export default MosqueList;