import React from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const ChallengeTracker = ({ challenges, onUpdate }) => {
  const handleJoin = async (id) => {
    try {
      await axios.put(`/api/challenges/${id}/join`);
      onUpdate();
    } catch (err) {
      alert('Join failed!');
    }
  };

  const handleAction = async (id) => {
    try {
      await axios.put(`/api/challenges/${id}/action`, { co2Saved: 0.1 });
      onUpdate();
    } catch (err) {
      alert('Action logged failed!');
    }
  };

  if (!challenges.length) {
    return (
      <div className="text-center py-8 text-gray-500">
        <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        <p className="text-sm">No challenges yet—create one above!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {challenges.map(challenge => (
        <motion.div 
          key={challenge._id} 
          className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all duration-200" 
          initial={{ scale: 0.95 }} 
          animate={{ scale: 1 }}
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 text-lg">{challenge.name}</h3>
              <p className="text-gray-600 text-sm mt-1">{challenge.description}</p>
            </div>
            <div className="ml-4 flex items-center space-x-1 text-sm text-gray-500">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span>{challenge.participants.length}</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                <span>{challenge.impactMetrics?.co2Saved?.toFixed(1) || 0}kg CO₂ saved</span>
              </div>
              <div className="flex items-center space-x-1">
                <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <span>{challenge.impactMetrics?.totalActions || 0} actions</span>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <button 
                onClick={() => handleJoin(challenge._id)} 
                className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
              >
                Join
              </button>
              <button 
                onClick={() => handleAction(challenge._id)} 
                className="px-3 py-1 bg-emerald-600 text-white text-sm rounded-lg hover:bg-emerald-700 transition-colors"
              >
                Log Action
              </button>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default ChallengeTracker;