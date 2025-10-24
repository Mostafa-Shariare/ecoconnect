import React, { useState, useEffect } from 'react';
import { useUser } from '../context/UserContext.jsx';
import { useNavigate, Link } from 'react-router-dom';
import TipForm from './TipForm';
import TipCard from './TipCard';
import ChallengeTracker from './ChallengeTracker';
import ChallengeForm from './ChallengeForm';
import ImpactChart from './ImpactChart';
import axios from 'axios';

const Dashboard = () => {
  const { user, logout, loading } = useUser();
  const navigate = useNavigate();
  const [tips, setTips] = useState([]);
  const [challenges, setChallenges] = useState([]);

  useEffect(() => {
    if (user) {
      fetchTips();
      fetchChallenges();
    }
  }, [user]);

  const fetchTips = async () => {
    try {
      const res = await axios.get('/api/tips');
      setTips(res.data);
    } catch (err) {
      console.error('Fetch tips error:', err);
    }
  };

  const fetchChallenges = async () => {
    try {
      const res = await axios.get('/api/challenges');
      setChallenges(res.data);
    } catch (err) {
      console.error('Fetch challenges error:', err);
    }
  };

  const handleLike = (tipId, newLikes) => {
    setTips(tips.map(tip => tip._id === tipId ? { ...tip, likes: newLikes } : tip));
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading...</p>
      </div>
    </div>
  );
  
  if (!user) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p className="text-gray-600 mb-4">Please log in to access the dashboard.</p>
        <Link to="/login" className="btn-primary">Go to Login</Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="h-8 w-8 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white text-sm">🌿</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900">EcoConnect</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Welcome, <span className="font-medium text-gray-900">{user.email}</span></span>
              <Link to="/profile" className="btn-secondary">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Profile
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card bg-gradient-to-r from-emerald-500 to-emerald-600 text-white">
            <div className="flex items-center">
              <div className="p-2 bg-white bg-opacity-20 rounded-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm opacity-90">Total Tips</p>
                <p className="text-2xl font-bold">{tips.length}</p>
              </div>
            </div>
          </div>
          
          <div className="card bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <div className="flex items-center">
              <div className="p-2 bg-white bg-opacity-20 rounded-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm opacity-90">Active Challenges</p>
                <p className="text-2xl font-bold">{challenges.length}</p>
              </div>
            </div>
          </div>
          
          <div className="card bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <div className="flex items-center">
              <div className="p-2 bg-white bg-opacity-20 rounded-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm opacity-90">Total Likes</p>
                <p className="text-2xl font-bold">{tips.reduce((sum, tip) => sum + tip.likes, 0)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Share Tip */}
            <div className="card">
              <div className="card-header">
                <h2 className="text-xl font-semibold text-gray-900">Share an Eco-Tip</h2>
                <p className="text-sm text-gray-600">Help the community with your sustainable living tips</p>
              </div>
              <TipForm onTipAdded={fetchTips} />
            </div>

            {/* Community Tips */}
            <div className="card">
              <div className="card-header">
                <h2 className="text-xl font-semibold text-gray-900">Community Tips</h2>
                <p className="text-sm text-gray-600">Discover eco-friendly tips from our community</p>
              </div>
              <div className="space-y-4">
                {tips.length > 0 ? (
                  tips.map(tip => (
                    <TipCard key={tip._id} tip={tip} onLike={handleLike} />
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <p className="mt-2">No tips yet. Be the first to share!</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Challenges */}
            <div className="card">
              <div className="card-header">
                <h2 className="text-xl font-semibold text-gray-900">Group Challenges</h2>
                <p className="text-sm text-gray-600">Join community challenges</p>
              </div>
              <div className="space-y-4">
                <ChallengeForm onChallengeAdded={fetchChallenges} />
                <ChallengeTracker challenges={challenges} onUpdate={fetchChallenges} />
              </div>
            </div>

            {/* Impact Chart */}
            <div className="card">
              <div className="card-header">
                <h2 className="text-xl font-semibold text-gray-900">Our Collective Impact</h2>
                <p className="text-sm text-gray-600">Track our environmental progress</p>
              </div>
              <ImpactChart challenges={challenges} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;