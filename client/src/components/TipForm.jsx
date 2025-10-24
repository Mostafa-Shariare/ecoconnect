import React, { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const TipForm = ({ onTipAdded }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await axios.post('/api/tips', { title, content });
      setTitle(''); 
      setContent('');
      onTipAdded();
    } catch (err) {
      alert('Failed to post tip!');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.form 
      onSubmit={handleSubmit} 
      className="space-y-4" 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
    >
      <div>
        <label htmlFor="tip-title" className="block text-sm font-medium text-gray-700 mb-2">
          Tip Title
        </label>
        <input
          id="tip-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., 'Reuse Glass Jars for Storage'"
          className="input-field"
          required
        />
      </div>
      
      <div>
        <label htmlFor="tip-content" className="block text-sm font-medium text-gray-700 mb-2">
          Your Eco-Tip
        </label>
        <textarea
          id="tip-content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Share your sustainable living tip with the community..."
          className="input-field resize-none"
          rows="4"
          required
        />
      </div>
      
      <button 
        type="submit" 
        disabled={isSubmitting}
        className="btn-primary w-full flex justify-center items-center"
      >
        {isSubmitting ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Sharing...
          </>
        ) : (
          'Share Tip'
        )}
      </button>
    </motion.form>
  );
};

export default TipForm;