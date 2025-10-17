import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Countdown from 'react-countdown';

const ViewCapsule = () => {
  const { id } = useParams();
  const [capsule, setCapsule] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCapsule = async () => {
      try {
        const response = await axios.get(`/api/capsules/${id}`);
        setCapsule(response.data);
      } catch (err) {
        setError('Failed to load capsule');
        console.error('Error fetching capsule:', err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchCapsule();
    }
  }, [id]);

  const countdownRenderer = ({ days, hours, minutes, seconds, completed }) => {
    if (completed) {
      return (
        <div className="text-center">
          <p className="text-2xl font-bold text-green-600 mb-4">Your capsule is now unlocked!</p>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">{capsule.title}</h2>
            <p className="whitespace-pre-wrap">{capsule.content}</p>
          </div>
        </div>
      );
    } else {
      return (
        <div className="text-center">
          <p className="text-xl mb-4">Time remaining until unlock:</p>
          <p className="text-3xl font-bold">
            {days}d {hours}h {minutes}m {seconds}s
          </p>
          <div className="mt-8 bg-gray-100 p-6 rounded-lg">
            <p className="text-lg">This capsule contains a message titled "{capsule.title}"</p>
            <p className="text-gray-600 mt-2">It will unlock on {new Date(capsule.unlockDate).toLocaleDateString()}</p>
          </div>
        </div>
      );
    }
  };

  if (loading) {
    return <div className="container mx-auto px-4 py-8">Loading...</div>;
  }

  if (error) {
    return <div className="container mx-auto px-4 py-8">Error: {error}</div>;
  }

  if (!capsule) {
    return <div className="container mx-auto px-4 py-8">Capsule not found</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Time Capsule</h1>
      
      <div className="max-w-2xl mx-auto">
        <Countdown 
          date={new Date(capsule.unlockDate)} 
          renderer={countdownRenderer}
        />
      </div>
    </div>
  );
};

export default ViewCapsule;