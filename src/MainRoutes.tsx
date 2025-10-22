import React from 'react';
import { Routes, Route } from 'react-router-dom';
import App from './App';
import SupportPage from './components/SupportPage';

const MainRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/support" element={<SupportPage />} /> { }
    </Routes>
  );
};

export default MainRoutes;
