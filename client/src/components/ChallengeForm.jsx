import React, { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const ChallengeForm = ({ onChallengeAdded }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await axios.post('/api/challenges', { name, description });
      setName('');
      setDescription('');
      onChallengeAdded();
    } catch (err) {
      alert('Failed to create challenge!');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.form 
      onSubmit={handleSubmit} 
      className="space-y-4 p-4 bg-blue-50 border border-blue-200 rounded-lg" 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
    >
      <h3 className="font-semibold text-blue-800 mb-3">Create New Challenge</h3>
      
      <div>
        <label htmlFor="challenge-name" className="block text-sm font-medium text-gray-700 mb-2">
          Challenge Name
        </label>
        <input
          id="challenge-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., 'Plastic-Free Week'"
          className="input-field"
          required
        />
      </div>
      
      <div>
        <label htmlFor="challenge-description" className="block text-sm font-medium text-gray-700 mb-2">
          Description
        </label>
        <textarea
          id="challenge-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe the challenge and its environmental impact..."
          className="input-field resize-none"
          rows="3"
          required
        />
      </div>
      
      <button 
        type="submit" 
        disabled={isSubmitting}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg transition-all duration-200 flex justify-center items-center"
      >
        {isSubmitting ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Creating...
          </>
        ) : (
          'Create Challenge'
        )}
      </button>
    </motion.form>
  );
};

export default ChallengeForm;
