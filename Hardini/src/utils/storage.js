import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  FIRST_LAUNCH: 'firstLaunch',
  USER_TOKEN: 'userToken',
  USER_DATA: 'userData',
  SELECTED_LANGUAGE: 'selectedLanguage',
  THEME_MODE: 'themeMode',
  NOTIFICATIONS_ENABLED: 'notificationsEnabled',
  LOCATION_PERMISSION: 'locationPermission',
  CROP_DATA: 'cropData',
  WEATHER_DATA: 'weatherData',
  MARKET_PRICES: 'marketPrices',
  SCHEMES_DATA: 'schemesData',
  REELS_DATA: 'reelsData',
  OFFLINE_DATA: 'offlineData',
};

export const checkFirstLaunch = async () => {
  try {
    const firstLaunch = await AsyncStorage.getItem(STORAGE_KEYS.FIRST_LAUNCH);
    if (firstLaunch === null) {
      await AsyncStorage.setItem(STORAGE_KEYS.FIRST_LAUNCH, 'false');
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error checking first launch:', error);
    return false;
  }
};

export const setFirstLaunch = async (value) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.FIRST_LAUNCH, value.toString());
  } catch (error) {
    console.error('Error setting first launch:', error);
  }
};

export const getItem = async (key) => {
  try {
    const item = await AsyncStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (error) {
    console.error(`Error getting item ${key}:`, error);
    return null;
  }
};

export const setItem = async (key, value) => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Error setting item ${key}:`, error);
    return false;
  }
};

export const removeItem = async (key) => {
  try {
    await AsyncStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`Error removing item ${key}:`, error);
    return false;
  }
};

export const clearAll = async () => {
  try {
    await AsyncStorage.clear();
    return true;
  } catch (error) {
    console.error('Error clearing storage:', error);
    return false;
  }
};

export const getAllKeys = async () => {
  try {
    return await AsyncStorage.getAllKeys();
  } catch (error) {
    console.error('Error getting all keys:', error);
    return [];
  }
};

export const multiGet = async (keys) => {
  try {
    return await AsyncStorage.multiGet(keys);
  } catch (error) {
    console.error('Error multi-getting items:', error);
    return [];
  }
};

export const multiSet = async (keyValuePairs) => {
  try {
    await AsyncStorage.multiSet(keyValuePairs);
    return true;
  } catch (error) {
    console.error('Error multi-setting items:', error);
    return false;
  }
};

export const multiRemove = async (keys) => {
  try {
    await AsyncStorage.multiRemove(keys);
    return true;
  } catch (error) {
    console.error('Error multi-removing items:', error);
    return false;
  }
};

// Specific storage functions for app data
export const saveUserData = async (userData) => {
  return await setItem(STORAGE_KEYS.USER_DATA, userData);
};

export const getUserData = async () => {
  return await getItem(STORAGE_KEYS.USER_DATA);
};

export const saveCropData = async (cropData) => {
  return await setItem(STORAGE_KEYS.CROP_DATA, cropData);
};

export const getCropData = async () => {
  return await getItem(STORAGE_KEYS.CROP_DATA);
};

export const saveWeatherData = async (weatherData) => {
  return await setItem(STORAGE_KEYS.WEATHER_DATA, weatherData);
};

export const getWeatherData = async () => {
  return await getItem(STORAGE_KEYS.WEATHER_DATA);
};

export const saveMarketPrices = async (marketPrices) => {
  return await setItem(STORAGE_KEYS.MARKET_PRICES, marketPrices);
};

export const getMarketPrices = async () => {
  return await getItem(STORAGE_KEYS.MARKET_PRICES);
};

export const saveSchemesData = async (schemesData) => {
  return await setItem(STORAGE_KEYS.SCHEMES_DATA, schemesData);
};

export const getSchemesData = async () => {
  return await getItem(STORAGE_KEYS.SCHEMES_DATA);
};

export const saveReelsData = async (reelsData) => {
  return await setItem(STORAGE_KEYS.REELS_DATA, reelsData);
};

export const getReelsData = async () => {
  return await getItem(STORAGE_KEYS.REELS_DATA);
};

export const saveOfflineData = async (offlineData) => {
  return await setItem(STORAGE_KEYS.OFFLINE_DATA, offlineData);
};

export const getOfflineData = async () => {
  return await getItem(STORAGE_KEYS.OFFLINE_DATA);
};

// Storage size management
export const getStorageSize = async () => {
  try {
    const keys = await AsyncStorage.getAllKeys();
    let totalSize = 0;
    
    for (const key of keys) {
      const item = await AsyncStorage.getItem(key);
      if (item) {
        totalSize += new Blob([item]).size;
      }
    }
    
    return {
      totalSize,
      totalSizeMB: (totalSize / (1024 * 1024)).toFixed(2),
      itemCount: keys.length,
    };
  } catch (error) {
    console.error('Error getting storage size:', error);
    return {totalSize: 0, totalSizeMB: '0', itemCount: 0};
  }
};

export const cleanupOldData = async (maxAgeInDays = 30) => {
  try {
    const keys = await AsyncStorage.getAllKeys();
    const now = Date.now();
    const maxAge = maxAgeInDays * 24 * 60 * 60 * 1000; // Convert to milliseconds
    
    for (const key of keys) {
      if (key.includes('_timestamp')) {
        const timestamp = await AsyncStorage.getItem(key);
        if (timestamp && (now - parseInt(timestamp)) > maxAge) {
          // Remove old data
          const dataKey = key.replace('_timestamp', '');
          await AsyncStorage.removeItem(dataKey);
          await AsyncStorage.removeItem(key);
        }
      }
    }
    
    return true;
  } catch (error) {
    console.error('Error cleaning up old data:', error);
    return false;
  }
};

export default {
  STORAGE_KEYS,
  checkFirstLaunch,
  setFirstLaunch,
  getItem,
  setItem,
  removeItem,
  clearAll,
  getAllKeys,
  multiGet,
  multiSet,
  multiRemove,
  saveUserData,
  getUserData,
  saveCropData,
  getCropData,
  saveWeatherData,
  getWeatherData,
  saveMarketPrices,
  getMarketPrices,
  saveSchemesData,
  getSchemesData,
  saveReelsData,
  getReelsData,
  saveOfflineData,
  getOfflineData,
  getStorageSize,
  cleanupOldData,
};
