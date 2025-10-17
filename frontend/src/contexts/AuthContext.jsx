import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authToken, setAuthToken] = useState(null);

  // Set up axios default headers when token changes
  useEffect(() => {
    if (authToken) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${authToken}`;
    } else {
      delete axios.defaults.headers.common['Authorization'];
    }
  }, [authToken]);

  const register = async (userData) => {
    const response = await axios.post('/api/auth/register', userData);
    setCurrentUser(response.data.user);
    setAuthToken(response.data.token);
    return response.data;
  };

  const login = async (credentials) => {
    const response = await axios.post('/api/auth/login', credentials);
    setCurrentUser(response.data.user);
    setAuthToken(response.data.token);
    return response.data;
  };

  const logout = async () => {
    try {
      await axios.post('/api/auth/logout');
    } catch (error) {
      console.error('Error during logout:', error);
    }
    setCurrentUser(null);
    setAuthToken(null);
  };

  useEffect(() => {
    const checkUserStatus = async () => {
      try {
        const response = await axios.get('/api/auth/status');
        setCurrentUser(response.data.user);
        // Note: The status endpoint doesn't return a token, so we don't set it here
      } catch (error) {
        setCurrentUser(null);
        setAuthToken(null);
      } finally {
        setLoading(false);
      }
    };

    checkUserStatus();
  }, []);

  const value = {
    currentUser,
    authToken,
    register,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {loading ? <div>Loading...</div> : children}
    </AuthContext.Provider>
  );
};