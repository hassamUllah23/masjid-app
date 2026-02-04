import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/MainLayout';
import Dashboard from './pages/Dashboard';
import MosqueList from './pages/MosqueList';
import RegisterMosque from './pages/RegisterMosque';
import MosqueDetail from './pages/MosqueDetail';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import UserRegistration from './pages/UserRegistration';
import About from './pages/About';
import Contact from './pages/Contact';
import SavedMosques from './pages/SavedMosques';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/mosque-list" element={<MosqueList />} />
          <Route path="/register-mosque" element={<RegisterMosque />} />
          <Route path="/mosque/:id" element={<MosqueDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/user-registration" element={<UserRegistration />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/saved-mosques" element={<SavedMosques />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;