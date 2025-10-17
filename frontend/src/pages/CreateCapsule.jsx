import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';

const CreateCapsule = () => {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    unlockDate: '',
    visibility: 'private'
  });
  
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { authToken } = useAuth();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    console.log('Submitting capsule data:', formData);
    console.log('Auth token:', authToken);
    
    try {
      const response = await axios.post('/api/capsules', formData);
      console.log('Capsule created successfully:', response.data);
      navigate(`/capsule/${response.data._id}`);
    } catch (error) {
      console.error('Error creating capsule:', error);
      console.error('Error response:', error.response);
      alert('Failed to create capsule. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Create New Time Capsule</h1>
      
      <form onSubmit={handleSubmit} className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <div className="mb-6">
          <label htmlFor="title" className="block text-gray-700 font-bold mb-2">
            Capsule Title
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        
        <div className="mb-6">
          <label htmlFor="content" className="block text-gray-700 font-bold mb-2">
            Message Content
          </label>
          <textarea
            id="content"
            name="content"
            value={formData.content}
            onChange={handleChange}
            rows="6"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          ></textarea>
        </div>
        
        <div className="mb-6">
          <label htmlFor="unlockDate" className="block text-gray-700 font-bold mb-2">
            Unlock Date
          </label>
          <input
            type="date"
            id="unlockDate"
            name="unlockDate"
            value={formData.unlockDate}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        
        <div className="mb-6">
          <label className="block text-gray-700 font-bold mb-2">
            Visibility
          </label>
          <div className="flex items-center">
            <input
              type="radio"
              id="private"
              name="visibility"
              value="private"
              checked={formData.visibility === 'private'}
              onChange={handleChange}
              className="mr-2"
            />
            <label htmlFor="private" className="mr-4">Private</label>
            
            <input
              type="radio"
              id="shared"
              name="visibility"
              value="shared"
              checked={formData.visibility === 'shared'}
              onChange={handleChange}
              className="mr-2"
            />
            <label htmlFor="shared">Shared</label>
          </div>
        </div>
        
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
          >
            {loading ? 'Creating...' : 'Create Capsule'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateCapsule;