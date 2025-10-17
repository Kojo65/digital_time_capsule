import { Link } from 'react-router-dom';
import Countdown from 'react-countdown';

const CapsuleCard = ({ capsule }) => {
  const { _id, title, unlockDate, status } = capsule;

  const countdownRenderer = ({ days, hours, minutes, seconds, completed }) => {
    if (completed) {
      return <span className="text-green-600 font-bold">Unlocked!</span>;
    } else {
      return (
        <span>
          {days}d {hours}h {minutes}m {seconds}s
        </span>
      );
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <div className="mb-4">
          <p className="text-gray-600">Unlock Date: {new Date(unlockDate).toLocaleDateString()}</p>
          <p className="text-gray-600">Status: 
            <span className={`ml-2 font-bold ${status === 'locked' ? 'text-red-600' : 'text-green-600'}`}>
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </span>
          </p>
        </div>
        <div className="mb-4">
          <p className="text-gray-600">Time Remaining:</p>
          <p className="text-lg font-bold">
            <Countdown 
              date={new Date(unlockDate)} 
              renderer={countdownRenderer}
            />
          </p>
        </div>
        <Link 
          to={`/capsule/${_id}`} 
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded inline-block"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default CapsuleCard;