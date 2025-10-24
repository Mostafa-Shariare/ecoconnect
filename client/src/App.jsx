import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider } from './context/UserContext.jsx';
import LoginForm from './components/LoginForm';
import Dashboard from './components/DashBoard';
import UserProfile from './components/UserProfile.jsx';

function App() {
  return (
    <Router>
      <UserProvider>
        <div className="min-h-screen">
          <Routes>
            <Route path="/" element={<Navigate to="/login" />} />
            <Route path="/login" element={<LoginForm />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<UserProfile />} />
          </Routes>
        </div>
      </UserProvider>
    </Router>
  );
}

export default App;