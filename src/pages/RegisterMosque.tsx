import React from 'react';
import MosqueRegistrationForm from '../components/MosqueRegistrationForm';

const RegisterMosque: React.FC = () => {
  return (
    <div style={{ padding: '24px' }}>
      <h1 style={{ marginBottom: '24px', fontSize: '24px', fontWeight: 600 }}>Register New Mosque</h1>
      <MosqueRegistrationForm />
    </div>
  );
};

export default RegisterMosque;