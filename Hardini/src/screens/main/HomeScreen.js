import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Dimensions,
} from 'react-native';
import {useTheme} from '../../contexts/ThemeContext';
import {useLanguage} from '../../contexts/LanguageContext';
import {useAuth} from '../../contexts/AuthContext';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import {Card, Title, Paragraph} from 'react-native-paper';

const {width} = Dimensions.get('window');

const HomeScreen = ({navigation}) => {
  const {theme} = useTheme();
  const {t} = useLanguage();
  const {user} = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const [weatherData, setWeatherData] = useState(null);
  const [cropAdvisory, setCropAdvisory] = useState([]);
  const [marketPrices, setMarketPrices] = useState([]);
  const [recentUpdates, setRecentUpdates] = useState([]);

  useEffect(() => {
    loadHomeData();
  }, []);

  const loadHomeData = async () => {
    // Simulate loading data
    setWeatherData({
      temperature: 28,
      humidity: 65,
      windSpeed: 12,
      rainfall: 0,
      condition: 'sunny',
      location: user?.village || 'Your Location',
    });

    setCropAdvisory([
      {
        id: 1,
        crop: 'Wheat',
        advice: 'Apply second dose of nitrogen fertilizer',
        priority: 'high',
        icon: '🌾',
      },
      {
        id: 2,
        crop: 'Rice',
        advice: 'Maintain water level at 5cm for next 10 days',
        priority: 'medium',
        icon: '🌾',
      },
    ]);

    setMarketPrices([
      {
        id: 1,
        crop: 'Wheat',
        price: 2200,
        unit: 'quintal',
        trend: 'up',
        change: '+150',
      },
      {
        id: 2,
        crop: 'Rice',
        price: 1800,
        unit: 'quintal',
        trend: 'down',
        change: '-50',
      },
    ]);

    setRecentUpdates([
      {
        id: 1,
        type: 'scheme',
        title: 'New PM-KISAN installment released',
        description: '₹2000 credited to your account',
        time: '2 hours ago',
        icon: '🏛️',
      },
      {
        id: 2,
        type: 'weather',
        title: 'Rain forecast for tomorrow',
        description: 'Prepare for light rainfall in your area',
        time: '4 hours ago',
        icon: '🌧️',
      },
    ]);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadHomeData();
    setRefreshing(false);
  };

  const getWeatherIcon = (condition) => {
    switch (condition) {
      case 'sunny':
        return '☀️';
      case 'cloudy':
        return '☁️';
      case 'rainy':
        return '🌧️';
      case 'partly-cloudy':
        return '⛅';
      default:
        return '🌤️';
    }
  };

  const getTrendIcon = (trend) => {
    return trend === 'up' ? '📈' : '📉';
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return theme.colors.error;
      case 'medium':
        return theme.colors.warning;
      case 'low':
        return theme.colors.success;
      default:
        return theme.colors.info;
    }
  };

  const quickActions = [
    {
      id: 1,
      title: t('advisory'),
      icon: 'leaf',
      color: theme.colors.primary,
      onPress: () => navigation.navigate('Advisory'),
    },
    {
      id: 2,
      title: t('schemes'),
      icon: 'government',
      color: theme.colors.tertiary,
      onPress: () => navigation.navigate('Schemes'),
    },
    {
      id: 3,
      title: t('marketplace'),
      icon: 'shopping',
      color: theme.colors.secondary,
      onPress: () => navigation.navigate('Marketplace'),
    },
    {
      id: 4,
      title: t('reels'),
      icon: 'video',
      color: theme.colors.reelsPrimary,
      onPress: () => navigation.navigate('Reels'),
    },
  ];

  return (
    <ScrollView
      style={[styles.container, {backgroundColor: theme.colors.background}]}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }>
      {/* Welcome Header */}
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.primaryVariant]}
        style={styles.welcomeHeader}>
        <View style={styles.welcomeContent}>
          <Text style={styles.welcomeText}>
            {t('welcomeMessage')}, {user?.name || 'Farmer'}! 👋
          </Text>
          <Text style={styles.welcomeSubtext}>
            Here's what's happening on your farm today
          </Text>
        </View>
      </LinearGradient>

      {/* Weather Card */}
      {weatherData && (
        <Card style={[styles.weatherCard, {backgroundColor: theme.colors.surface}]}>
          <Card.Content>
            <View style={styles.weatherHeader}>
              <View style={styles.weatherLocation}>
                <Icon name="map-marker" size={20} color={theme.colors.primary} />
                <Text style={[styles.locationText, {color: theme.colors.onSurface}]}>
                  {weatherData.location}
                </Text>
              </View>
              <Text style={[styles.weatherTime, {color: theme.colors.onSurfaceVariant}]}>
                {t('todayWeather')}
              </Text>
            </View>
            
            <View style={styles.weatherMain}>
              <Text style={styles.weatherIcon}>
                {getWeatherIcon(weatherData.condition)}
              </Text>
              <View style={styles.weatherDetails}>
                <Text style={[styles.temperature, {color: theme.colors.onSurface}]}>
                  {weatherData.temperature}°C
                </Text>
                <Text style={[styles.weatherCondition, {color: theme.colors.onSurfaceVariant}]}>
                  {weatherData.condition}
                </Text>
              </View>
            </View>

            <View style={styles.weatherStats}>
              <View style={styles.weatherStat}>
                <Icon name="water-percent" size={16} color={theme.colors.tertiary} />
                <Text style={[styles.statText, {color: theme.colors.onSurfaceVariant}]}>
                  {weatherData.humidity}%
                </Text>
              </View>
              <View style={styles.weatherStat}>
                <Icon name="weather-windy" size={16} color={theme.colors.tertiary} />
                <Text style={[styles.statText, {color: theme.colors.onSurfaceVariant}]}>
                  {weatherData.windSpeed} km/h
                </Text>
              </View>
              <View style={styles.weatherStat}>
                <Icon name="weather-rainy" size={16} color={theme.colors.tertiary} />
                <Text style={[styles.statText, {color: theme.colors.onSurfaceVariant}]}>
                  {weatherData.rainfall} mm
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>
      )}

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
          {t('quickActions')}
        </Text>
        <View style={styles.quickActionsGrid}>
          {quickActions.map((action) => (
            <TouchableOpacity
              key={action.id}
              style={[styles.actionButton, {backgroundColor: action.color}]}
              onPress={action.onPress}>
              <Icon name={action.icon} size={32} color={theme.colors.onPrimary} />
              <Text style={[styles.actionText, {color: theme.colors.onPrimary}]}>
                {action.title}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Crop Advisory */}
      {cropAdvisory.length > 0 && (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
            {t('cropAdvisory')}
          </Text>
          {cropAdvisory.map((advisory) => (
            <Card
              key={advisory.id}
              style={[
                styles.advisoryCard,
                {
                  backgroundColor: theme.colors.surface,
                  borderLeftColor: getPriorityColor(advisory.priority),
                },
              ]}>
              <Card.Content>
                <View style={styles.advisoryHeader}>
                  <Text style={styles.advisoryIcon}>{advisory.icon}</Text>
                  <View style={styles.advisoryContent}>
                    <Text style={[styles.advisoryCrop, {color: theme.colors.onSurface}]}>
                      {advisory.crop}
                    </Text>
                    <Text style={[styles.advisoryText, {color: theme.colors.onSurfaceVariant}]}>
                      {advisory.advice}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.priorityBadge,
                      {backgroundColor: getPriorityColor(advisory.priority)},
                    ]}>
                    <Text style={[styles.priorityText, {color: theme.colors.onPrimary}]}>
                      {advisory.priority}
                    </Text>
                  </View>
                </View>
              </Card.Content>
            </Card>
          ))}
        </View>
      )}

      {/* Market Prices */}
      {marketPrices.length > 0 && (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
            {t('marketPrices')}
          </Text>
          {marketPrices.map((price) => (
            <Card
              key={price.id}
              style={[styles.priceCard, {backgroundColor: theme.colors.surface}]}>
              <Card.Content>
                <View style={styles.priceHeader}>
                  <Text style={[styles.priceCrop, {color: theme.colors.onSurface}]}>
                    {price.crop}
                  </Text>
                  <Text style={[styles.priceValue, {color: theme.colors.price}]}>
                    ₹{price.price}/{price.unit}
                  </Text>
                </View>
                <View style={styles.priceTrend}>
                  <Text style={styles.trendIcon}>{getTrendIcon(price.trend)}</Text>
                  <Text
                    style={[
                      styles.priceChange,
                      {
                        color: price.trend === 'up' ? theme.colors.success : theme.colors.error,
                      },
                    ]}>
                    {price.change}
                  </Text>
                </View>
              </Card.Content>
            </Card>
          ))}
        </View>
      )}

      {/* Recent Updates */}
      {recentUpdates.length > 0 && (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
            {t('recentUpdates')}
          </Text>
          {recentUpdates.map((update) => (
            <Card
              key={update.id}
              style={[styles.updateCard, {backgroundColor: theme.colors.surface}]}>
              <Card.Content>
                <View style={styles.updateHeader}>
                  <Text style={styles.updateIcon}>{update.icon}</Text>
                  <View style={styles.updateContent}>
                    <Text style={[styles.updateTitle, {color: theme.colors.onSurface}]}>
                      {update.title}
                    </Text>
                    <Text style={[styles.updateDescription, {color: theme.colors.onSurfaceVariant}]}>
                      {update.description}
                    </Text>
                    <Text style={[styles.updateTime, {color: theme.colors.onSurfaceVariant}]}>
                      {update.time}
                    </Text>
                  </View>
                </View>
              </Card.Content>
            </Card>
          ))}
        </View>
      )}

      {/* Bottom Spacing */}
      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  welcomeHeader: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  welcomeContent: {
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
    textAlign: 'center',
  },
  welcomeSubtext: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
  },
  weatherCard: {
    margin: 16,
    elevation: 4,
    borderRadius: 16,
  },
  weatherHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  weatherLocation: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  weatherTime: {
    fontSize: 14,
    opacity: 0.8,
  },
  weatherMain: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  weatherIcon: {
    fontSize: 48,
    marginRight: 20,
  },
  weatherDetails: {
    flex: 1,
  },
  temperature: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  weatherCondition: {
    fontSize: 16,
    textTransform: 'capitalize',
  },
  weatherStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  weatherStat: {
    alignItems: 'center',
  },
  statText: {
    fontSize: 14,
    marginTop: 4,
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionButton: {
    width: (width - 48) / 2,
    aspectRatio: 1,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
    textAlign: 'center',
  },
  advisoryCard: {
    marginBottom: 12,
    borderRadius: 12,
    borderLeftWidth: 4,
    elevation: 2,
  },
  advisoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  advisoryIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  advisoryContent: {
    flex: 1,
  },
  advisoryCrop: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  advisoryText: {
    fontSize: 14,
    lineHeight: 20,
  },
  priorityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  priorityText: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  priceCard: {
    marginBottom: 12,
    borderRadius: 12,
    elevation: 2,
  },
  priceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  priceCrop: {
    fontSize: 16,
    fontWeight: '600',
  },
  priceValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  priceTrend: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trendIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  priceChange: {
    fontSize: 14,
    fontWeight: '600',
  },
  updateCard: {
    marginBottom: 12,
    borderRadius: 12,
    elevation: 2,
  },
  updateHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  updateIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  updateContent: {
    flex: 1,
  },
  updateTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  updateDescription: {
    fontSize: 14,
    marginBottom: 8,
    lineHeight: 20,
  },
  updateTime: {
    fontSize: 12,
    opacity: 0.7,
  },
  bottomSpacing: {
    height: 100,
  },
});

export default HomeScreen;
