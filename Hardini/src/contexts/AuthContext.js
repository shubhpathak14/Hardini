import React, {createContext, useContext, useState, useEffect} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Alert} from 'react-native';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({children}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const storedToken = await AsyncStorage.getItem('userToken');
      const storedUser = await AsyncStorage.getItem('userData');
      
      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('Error checking auth status:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (phoneNumber, password) => {
    try {
      setIsLoading(true);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock user data - in real app, this would come from API
      const mockUser = {
        id: '1',
        phoneNumber,
        name: 'Farmer User',
        email: 'farmer@example.com',
        aadhaarNumber: '123456789012',
        language: 'en',
        state: 'Maharashtra',
        district: 'Pune',
        village: 'Sample Village',
        crops: ['Wheat', 'Rice'],
        landSize: 5.5,
        landUnit: 'acres',
        profileImage: null,
        isVerified: true,
        createdAt: new Date().toISOString(),
      };
      
      const mockToken = 'mock-jwt-token-' + Date.now();
      
      // Store in AsyncStorage
      await AsyncStorage.setItem('userToken', mockToken);
      await AsyncStorage.setItem('userData', JSON.stringify(mockUser));
      
      setUser(mockUser);
      setToken(mockToken);
      setIsAuthenticated(true);
      
      return {success: true, user: mockUser};
    } catch (error) {
      console.error('Login error:', error);
      Alert.alert('Error', 'Login failed. Please try again.');
      return {success: false, error: error.message};
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setIsLoading(true);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock user data
      const mockUser = {
        id: Date.now().toString(),
        ...userData,
        isVerified: false,
        createdAt: new Date().toISOString(),
      };
      
      const mockToken = 'mock-jwt-token-' + Date.now();
      
      // Store in AsyncStorage
      await AsyncStorage.setItem('userToken', mockToken);
      await AsyncStorage.setItem('userData', JSON.stringify(mockUser));
      
      setUser(mockUser);
      setToken(mockToken);
      setIsAuthenticated(true);
      
      return {success: true, user: mockUser};
    } catch (error) {
      console.error('Registration error:', error);
      Alert.alert('Error', 'Registration failed. Please try again.');
      return {success: false, error: error.message};
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      setIsLoading(true);
      
      // Clear AsyncStorage
      await AsyncStorage.removeItem('userToken');
      await AsyncStorage.removeItem('userData');
      
      setUser(null);
      setToken(null);
      setIsAuthenticated(false);
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateProfile = async (updatedData) => {
    try {
      const updatedUser = {...user, ...updatedData};
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Update AsyncStorage
      await AsyncStorage.setItem('userData', JSON.stringify(updatedUser));
      
      setUser(updatedUser);
      return {success: true, user: updatedUser};
    } catch (error) {
      console.error('Profile update error:', error);
      Alert.alert('Error', 'Profile update failed. Please try again.');
      return {success: false, error: error.message};
    }
  };

  const verifyAadhaar = async (aadhaarNumber) => {
    try {
      setIsLoading(true);
      
      // Simulate API call to verify Aadhaar
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock verification - in real app, this would call UIDAI API
      const isValid = aadhaarNumber.length === 12 && /^\d+$/.test(aadhaarNumber);
      
      if (isValid) {
        return {success: true, verified: true};
      } else {
        return {success: false, verified: false, error: 'Invalid Aadhaar number'};
      }
    } catch (error) {
      console.error('Aadhaar verification error:', error);
      return {success: false, error: error.message};
    } finally {
      setIsLoading(false);
    }
  };

  const changePassword = async (currentPassword, newPassword) => {
    try {
      setIsLoading(true);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In real app, validate current password and update
      return {success: true};
    } catch (error) {
      console.error('Password change error:', error);
      return {success: false, error: error.message};
    } finally {
      setIsLoading(false);
    }
  };

  const forgotPassword = async (phoneNumber) => {
    try {
      setIsLoading(true);
      
      // Simulate API call to send OTP
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In real app, send OTP via SMS
      return {success: true, message: 'OTP sent to your phone number'};
    } catch (error) {
      console.error('Forgot password error:', error);
      return {success: false, error: error.message};
    } finally {
      setIsLoading(false);
    }
  };

  const resetPassword = async (phoneNumber, otp, newPassword) => {
    try {
      setIsLoading(true);
      
      // Simulate API call to verify OTP and reset password
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In real app, verify OTP and update password
      return {success: true, message: 'Password reset successfully'};
    } catch (error) {
      console.error('Password reset error:', error);
      return {success: false, error: error.message};
    } finally {
      setIsLoading(false);
    }
  };

  const value = {
    isAuthenticated,
    isLoading,
    user,
    token,
    login,
    register,
    logout,
    updateProfile,
    verifyAadhaar,
    changePassword,
    forgotPassword,
    resetPassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
