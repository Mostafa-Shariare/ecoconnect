import React from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const TipCard = ({ tip, onLike }) => {
  const handleLike = async () => {
    try {
      await axios.put(`/api/tips/${tip._id}/like`);
      onLike(tip._id, tip.likes + 1);
    } catch (err) {
      console.error('Like failed');
    }
  };

  return (
    <motion.div
      className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all duration-200"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-semibold text-gray-900 text-lg">{tip.title}</h3>
        <button 
          onClick={handleLike} 
          className="flex items-center space-x-1 text-emerald-600 hover:text-emerald-700 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
          </svg>
          <span className="text-sm font-medium">{tip.likes}</span>
        </button>
      </div>
      
      <p className="text-gray-700 mb-3 leading-relaxed">{tip.content}</p>
      
      <div className="flex items-center justify-between text-sm text-gray-500">
        <span>By <span className="font-medium text-gray-700">{tip.user?.email || 'Anonymous'}</span></span>
        <span>{new Date(tip.createdAt).toLocaleDateString()}</span>
      </div>
    </motion.div>
  );
};

export default TipCard;