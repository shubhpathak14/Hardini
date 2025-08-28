import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Sun, 
  Cloud, 
  CloudRain, 
  Wind, 
  Thermometer, 
  Droplets, 
  Calendar,
  TrendingUp,
  AlertTriangle,
  Lightbulb,
  BookOpen,
  Users,
  MapPin,
  Clock
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const HomeScreen = () => {
  const { user } = useAuth();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [weatherData, setWeatherData] = useState({
    temperature: 28,
    condition: 'sunny',
    humidity: 65,
    windSpeed: 12,
    location: 'Mumbai, Maharashtra'
  });

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const weatherConditions = {
    sunny: { icon: Sun, color: 'text-yellow-500', bg: 'bg-yellow-50' },
    cloudy: { icon: Cloud, color: 'text-gray-500', bg: 'bg-gray-50' },
    rainy: { icon: CloudRain, color: 'text-blue-500', bg: 'bg-blue-50' },
    windy: { icon: Wind, color: 'text-gray-400', bg: 'bg-gray-50' }
  };

  const quickActions = [
    {
      title: 'Crop Advisory',
      description: 'Get personalized farming advice',
      icon: Lightbulb,
      color: 'bg-green-500',
      href: '/advisory'
    },
    {
      title: 'Market Prices',
      description: 'Check current crop prices',
      icon: TrendingUp,
      color: 'bg-orange-500',
      href: '/marketplace'
    },
    {
      title: 'Government Schemes',
      description: 'Explore available subsidies',
      icon: BookOpen,
      color: 'bg-blue-500',
      href: '/schemes'
    },
    {
      title: 'Expert Consultation',
      description: 'Connect with farming experts',
      icon: Users,
      color: 'bg-purple-500',
      href: '/support'
    }
  ];

  const alerts = [
    {
      type: 'warning',
      message: 'Heavy rainfall expected in next 24 hours',
      icon: AlertTriangle,
      color: 'text-yellow-600',
      bg: 'bg-yellow-50'
    },
    {
      type: 'info',
      message: 'New government scheme for wheat farmers available',
      icon: BookOpen,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    }
  ];

  const recentActivities = [
    {
      action: 'Applied for PM-KISAN scheme',
      time: '2 hours ago',
      status: 'pending'
    },
    {
      action: 'Received crop advisory for rice',
      time: '1 day ago',
      status: 'completed'
    },
    {
      action: 'Sold 50kg wheat in marketplace',
      time: '2 days ago',
      status: 'completed'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const WeatherCard = () => {
    const condition = weatherConditions[weatherData.condition];
    const IconComponent = condition.icon;

    return (
      <motion.div 
        className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"
        variants={itemVariants}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Weather</h3>
          <div className={`p-2 rounded-full ${condition.bg}`}>
            <IconComponent className={`w-6 h-6 ${condition.color}`} />
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Thermometer className="w-5 h-5 text-red-500" />
              <span className="text-gray-600">Temperature</span>
            </div>
            <span className="text-2xl font-bold text-gray-900">{weatherData.temperature}°C</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Droplets className="w-5 h-5 text-blue-500" />
              <span className="text-gray-600">Humidity</span>
            </div>
            <span className="text-lg font-semibold text-gray-900">{weatherData.humidity}%</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Wind className="w-5 h-5 text-gray-500" />
              <span className="text-gray-600">Wind</span>
            </div>
            <span className="text-lg font-semibold text-gray-900">{weatherData.windSpeed} km/h</span>
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <MapPin className="w-4 h-4" />
            <span>{weatherData.location}</span>
          </div>
        </div>
      </motion.div>
    );
  };

  const QuickActionsGrid = () => (
    <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" variants={itemVariants}>
      {quickActions.map((action, index) => (
        <motion.div
          key={action.title}
          className="bg-white rounded-xl shadow-md p-4 border border-gray-100 hover:shadow-lg transition-shadow duration-200 cursor-pointer"
          whileHover={{ y: -5 }}
          transition={{ duration: 0.2 }}
        >
          <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center mb-3`}>
            <action.icon className="w-6 h-6 text-white" />
          </div>
          <h4 className="font-semibold text-gray-900 mb-1">{action.title}</h4>
          <p className="text-sm text-gray-600">{action.description}</p>
        </motion.div>
      ))}
    </motion.div>
  );

  const AlertsSection = () => (
    <motion.div className="space-y-3" variants={itemVariants}>
      {alerts.map((alert, index) => (
        <div key={index} className={`${alert.bg} border-l-4 border-l-yellow-400 p-4 rounded-r-lg`}>
          <div className="flex items-start space-x-3">
            <alert.icon className={`w-5 h-5 ${alert.color} mt-0.5 flex-shrink-0`} />
            <p className="text-sm text-gray-800">{alert.message}</p>
          </div>
        </div>
      ))}
    </motion.div>
  );

  const RecentActivities = () => (
    <motion.div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100" variants={itemVariants}>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activities</h3>
      <div className="space-y-3">
        {recentActivities.map((activity, index) => (
          <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
            <div className="flex items-center space-x-3">
              <div className={`w-2 h-2 rounded-full ${
                activity.status === 'completed' ? 'bg-green-500' : 'bg-yellow-500'
              }`} />
              <span className="text-sm text-gray-700">{activity.action}</span>
            </div>
            <span className="text-xs text-gray-500 flex items-center space-x-1">
              <Clock className="w-3 h-3" />
              <span>{activity.time}</span>
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-green-100 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          className="space-y-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Welcome Header */}
          <motion.div className="text-center" variants={itemVariants}>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Welcome back, {user?.name || 'Farmer'}! 👋
            </h1>
            <p className="text-lg text-gray-600">
              {currentTime.toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </motion.div>

          {/* Weather and Quick Actions Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Weather Card */}
            <div className="lg:col-span-1">
              <WeatherCard />
            </div>

            {/* Quick Actions */}
            <div className="lg:col-span-2">
              <motion.div variants={itemVariants}>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <QuickActionsGrid />
              </motion.div>
              </div>
          </div>

          {/* Alerts and Activities Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Alerts */}
            <motion.div variants={itemVariants}>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Important Alerts</h3>
              <AlertsSection />
            </motion.div>

            {/* Recent Activities */}
            <div>
              <RecentActivities />
            </div>
          </div>

          {/* Additional Features */}
          <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" variants={itemVariants}>
            {/* Crop Calendar */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center space-x-3 mb-4">
                <Calendar className="w-6 h-6 text-green-600" />
                <h3 className="text-lg font-semibold text-gray-900">Crop Calendar</h3>
              </div>
              <p className="text-gray-600 mb-4">Plan your farming activities with our seasonal calendar</p>
              <button className="btn-outline w-full">View Calendar</button>
            </div>

            {/* Market Trends */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center space-x-3 mb-4">
                <TrendingUp className="w-6 h-6 text-orange-600" />
                <h3 className="text-lg font-semibold text-gray-900">Market Trends</h3>
              </div>
              <p className="text-gray-600 mb-4">Stay updated with current market prices and trends</p>
              <button className="btn-outline w-full">View Trends</button>
            </div>

            {/* Community */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center space-x-3 mb-4">
                <Users className="w-6 h-6 text-purple-600" />
                <h3 className="text-lg font-semibold text-gray-900">Community</h3>
              </div>
              <p className="text-gray-600 mb-4">Connect with fellow farmers and share experiences</p>
              <button className="btn-outline w-full">Join Community</button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default HomeScreen;
