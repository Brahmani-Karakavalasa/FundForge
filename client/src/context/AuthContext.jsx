import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('forgefund_token') || null);
  const [loading, setLoading] = useState(true);

  // Configure Axios defaults
  if (token) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete axios.defaults.headers.common['Authorization'];
  }

  useEffect(() => {
    const fetchCurrentUser = async () => {
      if (token) {
        try {
          const res = await axios.get('/api/v1/auth/me');
          if (res.data.success) {
            setUser(res.data.user);
          }
        } catch (error) {
          console.warn('[AuthContext] Session verification error:', error.message);
          logout();
        }
      }
      setLoading(false);
    };
    fetchCurrentUser();
  }, [token]);

  const login = async (email, password) => {
    try {
      const res = await axios.post('/api/v1/auth/login', { email, password });
      if (res.data.success) {
        const { token: authToken, user: userData } = res.data;
        localStorage.setItem('forgefund_token', authToken);
        axios.defaults.headers.common['Authorization'] = `Bearer ${authToken}`;
        setToken(authToken);
        setUser(userData);
        return { success: true, user: userData };
      }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed. Please check credentials.'
      };
    }
  };

  const register = async (name, email, password, role = 'founder') => {
    try {
      const res = await axios.post('/api/v1/auth/register', { name, email, password, role });
      if (res.data.success) {
        const { token: authToken, user: userData } = res.data;
        localStorage.setItem('forgefund_token', authToken);
        axios.defaults.headers.common['Authorization'] = `Bearer ${authToken}`;
        setToken(authToken);
        setUser(userData);
        return { success: true, user: userData };
      }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Registration failed.'
      };
    }
  };

  const updateOnboarding = async (onboardingData) => {
    try {
      const res = await axios.put('/api/v1/auth/onboarding', onboardingData);
      if (res.data.success) {
        setUser(res.data.user);
        return { success: true };
      }
    } catch (error) {
      console.error('Failed to update onboarding:', error);
      return { success: false, message: error.response?.data?.message || 'Onboarding update failed.' };
    }
  };

  const logout = () => {
    localStorage.removeItem('forgefund_token');
    delete axios.defaults.headers.common['Authorization'];
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: !!user,
        role: user?.role || 'guest',
        isVerifiedInvestor: user?.role === 'investor' && user?.verificationStatus === 'verified',
        login,
        register,
        logout,
        updateOnboarding,
        setUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
