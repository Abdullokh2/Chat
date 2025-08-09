import React, { createContext, useContext, useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import { API_CONFIG, apiRequest } from '../config/api';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [socket, setSocket] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const token = localStorage.getItem('auth_token');
    const userData = localStorage.getItem('user_data');
    
    if (token && userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        connectSocket(parsedUser.id);
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user_data');
      }
    }
    setLoading(false);
  }, []);

  const connectSocket = (userId) => {
    const newSocket = io(API_CONFIG.SOCKET_URL, {
      auth: {
        userId: userId
      }
    });

    newSocket.on('connect', () => {
      console.log('Connected to server');
    });

    setSocket(newSocket);
    return newSocket;
  };

  const login = async (email, password) => {
    try {
      const data = await apiRequest('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      
      setUser(data.user);
      localStorage.setItem('auth_token', data.token);
      localStorage.setItem('user_data', JSON.stringify(data.user));
      connectSocket(data.user.id);
      return { success: true };
    } catch (error) {
      return { success: false, message: error.message || 'Connection error' };
    }
  };

  const register = async (userData) => {
    try {
      const data = await apiRequest('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify(userData),
      });

      setUser(data.user);
      localStorage.setItem('auth_token', data.token);
      localStorage.setItem('user_data', JSON.stringify(data.user));
      connectSocket(data.user.id);
      return { success: true };
    } catch (error) {
      return { success: false, message: error.message || 'Connection error' };
    }
  };

  const updateProfile = async (profileData) => {
    try {
      const data = await apiRequest(`/api/users/${user.id}`, {
        method: 'PUT',
        body: JSON.stringify(profileData),
      });
      
      setUser(data);
      localStorage.setItem('user_data', JSON.stringify(data));
      return { success: true, user: data };
    } catch (error) {
      return { success: false, message: error.message || 'Update failed' };
    }
  };

  const logout = () => {
    if (socket) {
      socket.disconnect();
    }
    setUser(null);
    setSocket(null);
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
  };

  const value = {
    user,
    socket,
    login,
    register,
    updateProfile,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}