import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Community from './pages/Community';
import About from './pages/About';
import ModulePlayer from './pages/ModulePlayer';
import CreateModule from './pages/CreateModule';
import Badges from './pages/Badges';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/modules" element={<Dashboard />} />
          <Route path="/modules/create" element={<CreateModule />} />
          <Route path="/modules/:id" element={<ModulePlayer />} />
          <Route path="/badges" element={<Badges />} />
          <Route path="/community" element={<Community />} />
          <Route path="/dashboard" element={<Navigate to="/modules" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
