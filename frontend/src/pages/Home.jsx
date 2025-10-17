import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Home = () => {
  const { currentUser } = useAuth();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Digital Time Capsule</h1>
        <p className="text-xl mb-8">Preserve your memories for the future</p>
        
        {!currentUser ? (
          <div className="space-y-4">
            <Link to="/register" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mr-4">
              Get Started
            </Link>
            <Link to="/login" className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded">
              Login
            </Link>
          </div>
        ) : (
          <Link to="/dashboard" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Go to Dashboard
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-4">Create</h2>
          <p>Create time capsules with messages, photos, and videos for your future self or loved ones.</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-4">Secure</h2>
          <p>Your capsules are securely stored and encrypted until the unlock date arrives.</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-4">Unlock</h2>
          <p>Receive notifications when your capsules unlock and share memories with others.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;