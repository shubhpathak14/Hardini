import React, {createContext, useContext, useState, useEffect} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {I18n} from 'i18next';
import {initReactI18next, useTranslation} from 'react-i18next';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// Language resources
const resources = {
  en: {
    translation: {
      // Common
      home: 'Home',
      profile: 'Profile',
      settings: 'Settings',
      logout: 'Logout',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      add: 'Add',
      search: 'Search',
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
      warning: 'Warning',
      info: 'Information',
      
      // Navigation
      advisory: 'Advisory',
      schemes: 'Schemes',
      marketplace: 'Marketplace',
      reels: 'Reels',
      support: 'Support',
      
      // Auth
      login: 'Login',
      register: 'Register',
      phoneNumber: 'Phone Number',
      password: 'Password',
      confirmPassword: 'Confirm Password',
      forgotPassword: 'Forgot Password?',
      resetPassword: 'Reset Password',
      aadhaarNumber: 'Aadhaar Number',
      verifyAadhaar: 'Verify Aadhaar',
      languageSelection: 'Select Language',
      profileSetup: 'Complete Profile',
      
      // Home
      welcomeMessage: 'Welcome to Hardini',
      todayWeather: 'Today\'s Weather',
      cropAdvisory: 'Crop Advisory',
      marketPrices: 'Market Prices',
      quickActions: 'Quick Actions',
      recentUpdates: 'Recent Updates',
      
      // Advisory
      weatherForecast: 'Weather Forecast',
      cropRecommendations: 'Crop Recommendations',
      pestAlerts: 'Pest Alerts',
      diseaseManagement: 'Disease Management',
      irrigationTips: 'Irrigation Tips',
      fertilizerGuide: 'Fertilizer Guide',
      
      // Schemes
      governmentSchemes: 'Government Schemes',
      subsidies: 'Subsidies',
      loans: 'Loans',
      insurance: 'Insurance',
      applyNow: 'Apply Now',
      eligibility: 'Eligibility',
      documents: 'Required Documents',
      
      // Marketplace
      buy: 'Buy',
      sell: 'Sell',
      seeds: 'Seeds',
      fertilizers: 'Fertilizers',
      equipment: 'Equipment',
      crops: 'Crops',
      price: 'Price',
      quantity: 'Quantity',
      location: 'Location',
      
      // Reels
      uploadReel: 'Upload Reel',
      shareExperience: 'Share Your Experience',
      farmingTips: 'Farming Tips',
      successStories: 'Success Stories',
      like: 'Like',
      comment: 'Comment',
      share: 'Share',
      
      // Profile
      personalInfo: 'Personal Information',
      farmingDetails: 'Farming Details',
      preferences: 'Preferences',
      notifications: 'Notifications',
      privacy: 'Privacy',
      help: 'Help & Support',
      about: 'About',
      terms: 'Terms & Conditions',
      
      // Support
      contactUs: 'Contact Us',
      callCenter: 'Call Center',
      whatsappSupport: 'WhatsApp Support',
      faq: 'Frequently Asked Questions',
      reportIssue: 'Report Issue',
      feedback: 'Feedback',
      
      // Weather
      temperature: 'Temperature',
      humidity: 'Humidity',
      windSpeed: 'Wind Speed',
      rainfall: 'Rainfall',
      sunny: 'Sunny',
      cloudy: 'Cloudy',
      rainy: 'Rainy',
      partlyCloudy: 'Partly Cloudy',
      
      // Crops
      wheat: 'Wheat',
      rice: 'Rice',
      maize: 'Maize',
      cotton: 'Cotton',
      sugarcane: 'Sugarcane',
      pulses: 'Pulses',
      vegetables: 'Vegetables',
      fruits: 'Fruits',
      
      // Units
      acres: 'Acres',
      hectares: 'Hectares',
      kg: 'kg',
      quintal: 'Quintal',
      ton: 'Ton',
      
      // States
      maharashtra: 'Maharashtra',
      punjab: 'Punjab',
      haryana: 'Haryana',
      uttarPradesh: 'Uttar Pradesh',
      madhyaPradesh: 'Madhya Pradesh',
      rajasthan: 'Rajasthan',
      gujarat: 'Gujarat',
      karnataka: 'Karnataka',
      tamilNadu: 'Tamil Nadu',
      andhraPradesh: 'Andhra Pradesh',
    },
  },
  hi: {
    translation: {
      // Common
      home: 'होम',
      profile: 'प्रोफ़ाइल',
      settings: 'सेटिंग्स',
      logout: 'लॉगआउट',
      save: 'सहेजें',
      cancel: 'रद्द करें',
      delete: 'हटाएं',
      edit: 'संपादित करें',
      add: 'जोड़ें',
      search: 'खोजें',
      loading: 'लोड हो रहा है...',
      error: 'त्रुटि',
      success: 'सफलता',
      warning: 'चेतावनी',
      info: 'जानकारी',
      
      // Navigation
      advisory: 'सलाह',
      schemes: 'योजनाएं',
      marketplace: 'बाज़ार',
      reels: 'रील्स',
      support: 'सहायता',
      
      // Auth
      login: 'लॉगिन',
      register: 'पंजीकरण',
      phoneNumber: 'फ़ोन नंबर',
      password: 'पासवर्ड',
      confirmPassword: 'पासवर्ड की पुष्टि करें',
      forgotPassword: 'पासवर्ड भूल गए?',
      resetPassword: 'पासवर्ड रीसेट करें',
      aadhaarNumber: 'आधार नंबर',
      verifyAadhaar: 'आधार सत्यापित करें',
      languageSelection: 'भाषा चुनें',
      profileSetup: 'प्रोफ़ाइल पूरा करें',
      
      // Home
      welcomeMessage: 'हरदिनी में आपका स्वागत है',
      todayWeather: 'आज का मौसम',
      cropAdvisory: 'फसल सलाह',
      marketPrices: 'बाज़ार के भाव',
      quickActions: 'त्वरित कार्य',
      recentUpdates: 'हाल के अपडेट',
      
      // Advisory
      weatherForecast: 'मौसम पूर्वानुमान',
      cropRecommendations: 'फसल सिफारिशें',
      pestAlerts: 'कीट अलर्ट',
      diseaseManagement: 'रोग प्रबंधन',
      irrigationTips: 'सिंचाई टिप्स',
      fertilizerGuide: 'उर्वरक गाइड',
      
      // Schemes
      governmentSchemes: 'सरकारी योजनाएं',
      subsidies: 'सब्सिडी',
      loans: 'ऋण',
      insurance: 'बीमा',
      applyNow: 'अभी आवेदन करें',
      eligibility: 'पात्रता',
      documents: 'आवश्यक दस्तावेज़',
      
      // Marketplace
      buy: 'खरीदें',
      sell: 'बेचें',
      seeds: 'बीज',
      fertilizers: 'उर्वरक',
      equipment: 'उपकरण',
      crops: 'फसलें',
      price: 'कीमत',
      quantity: 'मात्रा',
      location: 'स्थान',
      
      // Reels
      uploadReel: 'रील अपलोड करें',
      shareExperience: 'अपना अनुभव साझा करें',
      farmingTips: 'खेती के टिप्स',
      successStories: 'सफलता की कहानियां',
      like: 'लाइक',
      comment: 'टिप्पणी',
      share: 'शेयर',
      
      // Profile
      personalInfo: 'व्यक्तिगत जानकारी',
      farmingDetails: 'खेती का विवरण',
      preferences: 'प्राथमिकताएं',
      notifications: 'सूचनाएं',
      privacy: 'गोपनीयता',
      help: 'सहायता और समर्थन',
      about: 'के बारे में',
      terms: 'नियम और शर्तें',
      
      // Support
      contactUs: 'संपर्क करें',
      callCenter: 'कॉल सेंटर',
      whatsappSupport: 'व्हाट्सएप सहायता',
      faq: 'अक्सर पूछे जाने वाले प्रश्न',
      reportIssue: 'समस्या रिपोर्ट करें',
      feedback: 'प्रतिक्रिया',
      
      // Weather
      temperature: 'तापमान',
      humidity: 'आर्द्रता',
      windSpeed: 'हवा की गति',
      rainfall: 'वर्षा',
      sunny: 'धूप',
      cloudy: 'बादल',
      rainy: 'बारिश',
      partlyCloudy: 'आंशिक बादल',
      
      // Crops
      wheat: 'गेहूं',
      rice: 'चावल',
      maize: 'मक्का',
      cotton: 'कपास',
      sugarcane: 'गन्ना',
      pulses: 'दालें',
      vegetables: 'सब्जियां',
      fruits: 'फल',
      
      // Units
      acres: 'एकड़',
      hectares: 'हेक्टेयर',
      kg: 'किलोग्राम',
      quintal: 'क्विंटल',
      ton: 'टन',
      
      // States
      maharashtra: 'महाराष्ट्र',
      punjab: 'पंजाब',
      haryana: 'हरियाणा',
      uttarPradesh: 'उत्तर प्रदेश',
      madhyaPradesh: 'मध्य प्रदेश',
      rajasthan: 'राजस्थान',
      gujarat: 'गुजरात',
      karnataka: 'कर्नाटक',
      tamilNadu: 'तमिलनाडु',
      andhraPradesh: 'आंध्र प्रदेश',
    },
  },
  mr: {
    translation: {
      // Common
      home: 'मुख्यपृष्ठ',
      profile: 'प्रोफाइल',
      settings: 'सेटिंग्ज',
      logout: 'लॉगआउट',
      save: 'जतन करा',
      cancel: 'रद्द करा',
      delete: 'काढून टाका',
      edit: 'संपादित करा',
      add: 'जोडा',
      search: 'शोधा',
      loading: 'लोड होत आहे...',
      error: 'त्रुटी',
      success: 'यशस्वी',
      warning: 'चेतावणी',
      info: 'माहिती',
      
      // Navigation
      advisory: 'सल्ला',
      schemes: 'योजना',
      marketplace: 'बाजार',
      reels: 'रील्स',
      support: 'सहाय्य',
      
      // Auth
      login: 'लॉगिन',
      register: 'नोंदणी',
      phoneNumber: 'फोन नंबर',
      password: 'पासवर्ड',
      confirmPassword: 'पासवर्डची पुष्टी करा',
      forgotPassword: 'पासवर्ड विसरलात?',
      resetPassword: 'पासवर्ड रीसेट करा',
      aadhaarNumber: 'आधार नंबर',
      verifyAadhaar: 'आधार पडताळा',
      languageSelection: 'भाषा निवडा',
      profileSetup: 'प्रोफाइल पूर्ण करा',
      
      // Home
      welcomeMessage: 'हरदिनी मध्ये आपले स्वागत आहे',
      todayWeather: 'आजचे हवामान',
      cropAdvisory: 'पीक सल्ला',
      marketPrices: 'बाजार भाव',
      quickActions: 'त्वरित कृती',
      recentUpdates: 'अलीकडील अपडेट्स',
      
      // Advisory
      weatherForecast: 'हवामान अंदाज',
      cropRecommendations: 'पीक शिफारसी',
      pestAlerts: 'कीड सूचना',
      diseaseManagement: 'रोग व्यवस्थापन',
      irrigationTips: 'सिंचन टिप्स',
      fertilizerGuide: 'खत मार्गदर्शन',
      
      // Schemes
      governmentSchemes: 'सरकारी योजना',
      subsidies: 'सबसिडी',
      loans: 'कर्ज',
      insurance: 'विमा',
      applyNow: 'आता अर्ज करा',
      eligibility: 'पात्रता',
      documents: 'आवश्यक कागदपत्रे',
      
      // Marketplace
      buy: 'खरेदी करा',
      sell: 'विक्री करा',
      seeds: 'बियाणे',
      fertilizers: 'खते',
      equipment: 'उपकरणे',
      crops: 'पिके',
      price: 'किंमत',
      quantity: 'प्रमाण',
      location: 'स्थान',
      
      // Reels
      uploadReel: 'रील अपलोड करा',
      shareExperience: 'तुमचा अनुभव सामायिक करा',
      farmingTips: 'शेती टिप्स',
      successStories: 'यशाच्या कथा',
      like: 'आवडले',
      comment: 'टिप्पणी',
      share: 'सामायिक करा',
      
      // Profile
      personalInfo: 'वैयक्तिक माहिती',
      farmingDetails: 'शेतीचा तपशील',
      preferences: 'प्राधान्ये',
      notifications: 'सूचना',
      privacy: 'गोपनीयता',
      help: 'सहाय्य आणि समर्थन',
      about: 'बद्दल',
      terms: 'नियम आणि अटी',
      
      // Support
      contactUs: 'आमच्याशी संपर्क साधा',
      callCenter: 'कॉल सेंटर',
      whatsappSupport: 'व्हॉट्सअॅप सहाय्य',
      faq: 'वारंवार विचारले जाणारे प्रश्न',
      reportIssue: 'समस्या अहवाल द्या',
      feedback: 'अभिप्राय',
      
      // Weather
      temperature: 'तापमान',
      humidity: 'आर्द्रता',
      windSpeed: 'वाऱ्याचा वेग',
      rainfall: 'पाऊस',
      sunny: 'सूर्यप्रकाश',
      cloudy: 'ढगाळ',
      rainy: 'पावसाळे',
      partlyCloudy: 'अंशतः ढगाळ',
      
      // Crops
      wheat: 'गहू',
      rice: 'भात',
      maize: 'मका',
      cotton: 'कापूस',
      sugarcane: 'ऊस',
      pulses: 'डाळी',
      vegetables: 'भाज्या',
      fruits: 'फळे',
      
      // Units
      acres: 'एकर',
      hectares: 'हेक्टर',
      kg: 'किलो',
      quintal: 'क्विंटल',
      ton: 'टन',
      
      // States
      maharashtra: 'महाराष्ट्र',
      punjab: 'पंजाब',
      haryana: 'हरियाणा',
      uttarPradesh: 'उत्तर प्रदेश',
      madhyaPradesh: 'मध्य प्रदेश',
      rajasthan: 'राजस्थान',
      gujarat: 'गुजरात',
      karnataka: 'कर्नाटक',
      tamilNadu: 'तामिळनाडू',
      andhraPradesh: 'आंध्र प्रदेश',
    },
  },
  pa: {
    translation: {
      // Common
      home: 'ਘਰ',
      profile: 'ਪ੍ਰੋਫਾਈਲ',
      settings: 'ਸੈਟਿੰਗਾਂ',
      logout: 'ਲੌਗਆਉਟ',
      save: 'ਸੇਵ ਕਰੋ',
      cancel: 'ਰੱਦ ਕਰੋ',
      delete: 'ਹਟਾਓ',
      edit: 'ਸੰਪਾਦਿਤ ਕਰੋ',
      add: 'ਜੋੜੋ',
      search: 'ਖੋਜ',
      loading: 'ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...',
      error: 'ਗਲਤੀ',
      success: 'ਸਫਲਤਾ',
      warning: 'ਚੇਤਾਵਨੀ',
      info: 'ਜਾਣਕਾਰੀ',
      
      // Navigation
      advisory: 'ਸਲਾਹ',
      schemes: 'ਯੋਜਨਾਵਾਂ',
      marketplace: 'ਬਾਜ਼ਾਰ',
      reels: 'ਰੀਲਜ਼',
      support: 'ਸਹਾਇਤਾ',
      
      // Auth
      login: 'ਲੌਗਇਨ',
      register: 'ਰਜਿਸਟਰ',
      phoneNumber: 'ਫੋਨ ਨੰਬਰ',
      password: 'ਪਾਸਵਰਡ',
      confirmPassword: 'ਪਾਸਵਰਡ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ',
      forgotPassword: 'ਪਾਸਵਰਡ ਭੁੱਲ ਗਏ?',
      resetPassword: 'ਪਾਸਵਰਡ ਰੀਸੈਟ ਕਰੋ',
      aadhaarNumber: 'ਆਧਾਰ ਨੰਬਰ',
      verifyAadhaar: 'ਆਧਾਰ ਤਸਦੀਕ ਕਰੋ',
      languageSelection: 'ਭਾਸ਼ਾ ਚੁਣੋ',
      profileSetup: 'ਪ੍ਰੋਫਾਈਲ ਪੂਰਾ ਕਰੋ',
      
      // Home
      welcomeMessage: 'ਹਰਦੀਨੀ ਵਿੱਚ ਤੁਹਾਡਾ ਸਵਾਗਤ ਹੈ',
      todayWeather: 'ਅੱਜ ਦਾ ਮੌਸਮ',
      cropAdvisory: 'ਫਸਲ ਸਲਾਹ',
      marketPrices: 'ਬਾਜ਼ਾਰ ਦੇ ਭਾਅ',
      quickActions: 'ਤੇਜ਼ ਕਾਰਵਾਈਆਂ',
      recentUpdates: 'ਹਾਲੀਆ ਅਪਡੇਟਸ',
      
      // Advisory
      weatherForecast: 'ਮੌਸਮ ਦੀ ਭਵਿੱਖਬਾਣੀ',
      cropRecommendations: 'ਫਸਲ ਦੀਆਂ ਸਿਫਾਰਸ਼ਾਂ',
      pestAlerts: 'ਕੀੜੇ ਅਲਰਟ',
      diseaseManagement: 'ਰੋਗ ਪ੍ਰਬੰਧਨ',
      irrigationTips: 'ਸਿੰਜਾਈ ਟਿਪਸ',
      fertilizerGuide: 'ਖਾਦ ਗਾਈਡ',
      
      // Schemes
      governmentSchemes: 'ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ',
      subsidies: 'ਸਬਸਿਡੀ',
      loans: 'ਕਰਜ਼ੇ',
      insurance: 'ਬੀਮਾ',
      applyNow: 'ਹੁਣੇ ਅਰਜ਼ੀ ਦਿਓ',
      eligibility: 'ਯੋਗਤਾ',
      documents: 'ਲੋੜੀਂਦੇ ਦਸਤਾਵੇਜ਼',
      
      // Marketplace
      buy: 'ਖਰੀਦੋ',
      sell: 'ਵੇਚੋ',
      seeds: 'ਬੀਜ',
      fertilizers: 'ਖਾਦਾਂ',
      equipment: 'ਉਪਕਰਣ',
      crops: 'ਫਸਲਾਂ',
      price: 'ਕੀਮਤ',
      quantity: 'ਮਾਤਰਾ',
      location: 'ਟਿਕਾਣਾ',
      
      // Reels
      uploadReel: 'ਰੀਲ ਅਪਲੋਡ ਕਰੋ',
      shareExperience: 'ਆਪਣਾ ਤਜਰਬਾ ਸਾਂਝਾ ਕਰੋ',
      farmingTips: 'ਖੇਤੀਬਾੜੀ ਟਿਪਸ',
      successStories: 'ਸਫਲਤਾ ਦੀਆਂ ਕਹਾਣੀਆਂ',
      like: 'ਪਸੰਦ',
      comment: 'ਟਿੱਪਣੀ',
      share: 'ਸਾਂਝਾ ਕਰੋ',
      
      // Profile
      personalInfo: 'ਨਿੱਜੀ ਜਾਣਕਾਰੀ',
      farmingDetails: 'ਖੇਤੀਬਾੜੀ ਦਾ ਵੇਰਵਾ',
      preferences: 'ਤਰਜੀਹਾਂ',
      notifications: 'ਸੂਚਨਾਵਾਂ',
      privacy: 'ਗੋਪਨੀਯਤਾ',
      help: 'ਸਹਾਇਤਾ ਅਤੇ ਸਮਰਥਨ',
      about: 'ਬਾਰੇ',
      terms: 'ਨਿਯਮ ਅਤੇ ਸ਼ਰਤਾਂ',
      
      // Support
      contactUs: 'ਸਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰੋ',
      callCenter: 'ਕਾਲ ਸੈਂਟਰ',
      whatsappSupport: 'ਵਾਟਸਐਪ ਸਹਾਇਤਾ',
      faq: 'ਆਮ ਪੁੱਛੇ ਜਾਣ ਵਾਲੇ ਸਵਾਲ',
      reportIssue: 'ਸਮੱਸਿਆ ਦੀ ਰਿਪੋਰਟ ਕਰੋ',
      feedback: 'ਫੀਡਬੈਕ',
      
      // Weather
      temperature: 'ਤਾਪਮਾਨ',
      humidity: 'ਨਮੀ',
      windSpeed: 'ਹਵਾ ਦੀ ਗਤੀ',
      rainfall: 'ਮੀਂਹ',
      sunny: 'ਧੁੱਪ',
      cloudy: 'ਬੱਦਲ',
      rainy: 'ਮੀਂਹ',
      partlyCloudy: 'ਅੱਧਾ ਬੱਦਲ',
      
      // Crops
      wheat: 'ਗੇਹੂੰ',
      rice: 'ਚਾਵਲ',
      maize: 'ਮੱਕੀ',
      cotton: 'ਕਪਾਹ',
      sugarcane: 'ਗੰਨਾ',
      pulses: 'ਦਾਲਾਂ',
      vegetables: 'ਸਬਜ਼ੀਆਂ',
      fruits: 'ਫਲ',
      
      // Units
      acres: 'ਏਕੜ',
      hectares: 'ਹੈਕਟੇਅਰ',
      kg: 'ਕਿਲੋ',
      quintal: 'ਕੁਇੰਟਲ',
      ton: 'ਟਨ',
      
      // States
      maharashtra: 'ਮਹਾਰਾਸ਼ਟਰ',
      punjab: 'ਪੰਜਾਬ',
      haryana: 'ਹਰਿਆਣਾ',
      uttarPradesh: 'ਉੱਤਰ ਪ੍ਰਦੇਸ਼',
      madhyaPradesh: 'ਮੱਧ ਪ੍ਰਦੇਸ਼',
      rajasthan: 'ਰਾਜਸਥਾਨ',
      gujarat: 'ਗੁਜਰਾਤ',
      karnataka: 'ਕਰਨਾਟਕ',
      tamilNadu: 'ਤਾਮਿਲਨਾਡੂ',
      andhraPradesh: 'ਆਂਧਰਾ ਪ੍ਰਦੇਸ਼',
    },
  },
};

// Initialize i18next
const i18n = new I18n();
i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en', // default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export const LanguageProvider = ({children}) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    loadSavedLanguage();
  }, []);

  const loadSavedLanguage = async () => {
    try {
      const savedLanguage = await AsyncStorage.getItem('selectedLanguage');
      if (savedLanguage) {
        setCurrentLanguage(savedLanguage);
        i18n.changeLanguage(savedLanguage);
      }
    } catch (error) {
      console.error('Error loading saved language:', error);
    }
  };

  const changeLanguage = async (languageCode) => {
    try {
      setCurrentLanguage(languageCode);
      i18n.changeLanguage(languageCode);
      await AsyncStorage.setItem('selectedLanguage', languageCode);
    } catch (error) {
      console.error('Error saving language:', error);
    }
  };

  const getAvailableLanguages = () => {
    return [
      {code: 'en', name: 'English', nativeName: 'English'},
      {code: 'hi', name: 'Hindi', nativeName: 'हिंदी'},
      {code: 'mr', name: 'Marathi', nativeName: 'मराठी'},
      {code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ'},
      {code: 'bn', name: 'Bengali', nativeName: 'বাংলা'},
      {code: 'te', name: 'Telugu', nativeName: 'తెలుగు'},
      {code: 'ta', name: 'Tamil', nativeName: 'தமிழ்'},
      {code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી'},
      {code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ'},
      {code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം'},
      {code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ'},
      {code: 'as', name: 'Assamese', nativeName: 'অসমীয়া'},
    ];
  };

  const value = {
    currentLanguage,
    changeLanguage,
    getAvailableLanguages,
    t: (key) => i18n.t(key),
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};
