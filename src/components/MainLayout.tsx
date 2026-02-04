import React from 'react';
import { Layout, Menu, Button, Space } from 'antd';

import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import PageTransition from './PageTransition';
import Footer from './Footer';
import { 
  PRIMARY_GRADIENT,
  TEXT_WHITE,
  BOX_SHADOW 
} from '../utils/colors';

const { Header, Content } = Layout;

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      key: '/',
      label: 'Home',
    },
    {
      key: '/mosque-list',
      label: 'Mosques',
    },
    {
      key: '/register-mosque',
      label: 'Register Mosque',
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header style={{ 
        padding: 0, 
        background: PRIMARY_GRADIENT,
        position: 'sticky',
        top: 0,
        zIndex: 1,
        width: '100%',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          height: '100%',
          padding: '0 24px',
          boxShadow: BOX_SHADOW,
        }}>
          <div style={{
            fontSize: '20px',
            fontWeight: 'bold',
            marginRight: '48px',
            cursor: 'pointer',
            color: TEXT_WHITE,
          }} onClick={() => navigate('/')}>
            Masjid.pk
          </div>
          <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
            <Menu
              mode="horizontal"
              selectedKeys={[location.pathname]}
              items={menuItems}
              onClick={({ key }) => navigate(key)}
              style={{ 
                flex: 1, 
                minWidth: 0,
                background: 'transparent',
                borderBottom: 'none',
                color: TEXT_WHITE
              }}
              theme="dark"
            />
            <Space>
              <Button 
                type={location.pathname === '/saved-mosques' ? 'primary' : 'text'}
                onClick={() => navigate('/saved-mosques')}
                style={{
                  color: TEXT_WHITE
                }}
              >
                Saved Mosques
              </Button>
              <Button 
                type="text" 
                onClick={() => navigate('/login')}
                style={{
                  color: TEXT_WHITE
                }}
              >
                Sign In
              </Button>
              <Button 
                type="default"
                onClick={() => navigate('/user-registration')}
                style={{
                  color: TEXT_WHITE,
                  borderColor: TEXT_WHITE,
                  borderRadius: '6px',
                  fontWeight: 600,
                  borderWidth: '1px',
                  background: 'transparent'
                }}
              >
                Sign Up
              </Button>
            </Space>
          </div>
        </div>
      </Header>
      <Content style={{ 
        background: '#fff',
        flex: '1 0 auto',
      }}>
        <AnimatePresence mode="wait">
          <PageTransition key={location.pathname}>
            {children}
          </PageTransition>
        </AnimatePresence>
      </Content>
      <Footer />
    </Layout>
  );
};

export default MainLayout;