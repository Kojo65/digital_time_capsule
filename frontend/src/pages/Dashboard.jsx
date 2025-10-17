import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import CapsuleCard from '../components/CapsuleCard';

const Dashboard = () => {
  const [capsules, setCapsules] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCapsules = async () => {
      try {
        const response = await axios.get('/api/capsules');
        setCapsules(response.data);
      } catch (error) {
        console.error('Error fetching capsules:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCapsules();
  }, []);

  if (loading) {
    return <div className="container mx-auto px-4 py-8">Loading...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">My Time Capsules</h1>
        <Link 
          to="/create" 
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Create New Capsule
        </Link>
      </div>

      {capsules.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-xl mb-4">You haven't created any time capsules yet.</p>
          <Link 
            to="/create" 
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Create Your First Capsule
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capsules.map(capsule => (
            <CapsuleCard key={capsule._id} capsule={capsule} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;