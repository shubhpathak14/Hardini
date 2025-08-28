import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl, Dimensions, Alert} from 'react-native';
import {useTheme} from '../../contexts/ThemeContext';
import {useLanguage} from '../../contexts/LanguageContext';
import {useAuth} from '../../contexts/AuthContext';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {Card, Title, Paragraph, Chip, Button, FAB, Portal, Modal, TextInput} from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import {LineChart} from 'react-native-chart-kit';

const AdvisoryScreen = ({navigation}) => {
  const {theme} = useTheme();
  const {t} = useLanguage();
  const {user} = useAuth();
  
  const [refreshing, setRefreshing] = useState(false);
  const [weatherData, setWeatherData] = useState(null);
  const [cropAdvisory, setCropAdvisory] = useState([]);
  const [pestAlerts, setPestAlerts] = useState([]);
  const [farmingTips, setFarmingTips] = useState([]);
  const [selectedCrop, setSelectedCrop] = useState('all');
  const [askQuestionModal, setAskQuestionModal] = useState(false);
  const [question, setQuestion] = useState('');

  useEffect(() => {
    loadAdvisoryData();
  }, []);

  const loadAdvisoryData = async () => {
    // Simulate API call
    setTimeout(() => {
      setWeatherData({
        temperature: 28,
        humidity: 65,
        windSpeed: 12,
        condition: 'Partly Cloudy',
        forecast: [
          {day: 'Today', temp: 28, condition: 'Partly Cloudy'},
          {day: 'Tomorrow', temp: 30, condition: 'Sunny'},
          {day: 'Day 3', temp: 27, condition: 'Light Rain'},
          {day: 'Day 4', temp: 29, condition: 'Cloudy'},
          {day: 'Day 5', temp: 31, condition: 'Sunny'}
        ]
      });

      setCropAdvisory([
        {
          id: 1,
          crop: 'Wheat',
          priority: 'high',
          title: 'Optimal Sowing Time',
          description: 'Current weather conditions are perfect for wheat sowing. Soil temperature is ideal at 20-25°C.',
          recommendation: 'Start sowing wheat seeds within the next 3-5 days for best results.',
          icon: '🌾'
        },
        {
          id: 2,
          crop: 'Rice',
          priority: 'medium',
          title: 'Water Management',
          description: 'Monitor water levels in paddy fields. Maintain 2-3 inches of standing water.',
          recommendation: 'Check irrigation channels and ensure proper water distribution.',
          icon: '🌾'
        },
        {
          id: 3,
          crop: 'Cotton',
          priority: 'low',
          title: 'Pest Monitoring',
          description: 'Keep an eye on bollworm activity. Current conditions favor pest development.',
          recommendation: 'Apply preventive measures and monitor pest population weekly.',
          icon: '🧶'
        }
      ]);

      setPestAlerts([
        {
          id: 1,
          crop: 'Wheat',
          pest: 'Aphids',
          severity: 'high',
          description: 'Aphid population increasing in wheat fields. Favorable weather conditions.',
          action: 'Apply neem-based pesticides or contact insecticides if threshold is exceeded.',
          icon: '🦗'
        },
        {
          id: 2,
          crop: 'Rice',
          pest: 'Stem Borer',
          severity: 'medium',
          description: 'Early signs of stem borer damage observed in some fields.',
          action: 'Monitor for egg masses and apply appropriate control measures.',
          icon: '🐛'
        }
      ]);

      setFarmingTips([
        {
          id: 1,
          title: 'Soil Health Management',
          description: 'Regular soil testing helps maintain optimal nutrient levels. Test soil every 2-3 years.',
          category: 'Soil Management',
          icon: '🌱'
        },
        {
          id: 2,
          title: 'Crop Rotation Benefits',
          description: 'Rotate crops to break pest cycles and improve soil fertility naturally.',
          category: 'Sustainable Farming',
          icon: '🔄'
        },
        {
          id: 3,
          title: 'Water Conservation',
          description: 'Use drip irrigation and mulching to conserve water and improve efficiency.',
          category: 'Water Management',
          icon: '💧'
        }
      ]);
    }, 1000);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadAdvisoryData();
    setRefreshing(false);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return theme.colors.error;
      case 'medium': return theme.colors.warning;
      case 'low': return theme.colors.primary;
      default: return theme.colors.outline;
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return theme.colors.error;
      case 'medium': return theme.colors.warning;
      case 'low': return theme.colors.primary;
      default: return theme.colors.outline;
    }
  };

  const getWeatherIcon = (condition) => {
    switch (condition.toLowerCase()) {
      case 'sunny': return '☀️';
      case 'cloudy': return '☁️';
      case 'partly cloudy': return '⛅';
      case 'rain': return '🌧️';
      case 'light rain': return '🌦️';
      default: return '🌤️';
    }
  };

  const handleAskQuestion = () => {
    if (question.trim()) {
      // Here you would typically send the question to an AI service
      Alert.alert('Question Submitted', 'Our farming experts will review your question and provide a detailed response within 24 hours.');
      setQuestion('');
      setAskQuestionModal(false);
    }
  };

  const filteredAdvisory = selectedCrop === 'all' 
    ? cropAdvisory 
    : cropAdvisory.filter(advice => advice.crop.toLowerCase() === selectedCrop.toLowerCase());

  const crops = ['all', 'wheat', 'rice', 'cotton', 'maize', 'sugarcane'];

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <ScrollView 
        style={styles.scrollView}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {/* Header */}
        <LinearGradient 
          colors={[theme.colors.primary, theme.colors.primaryVariant]} 
          style={styles.header}
        >
          <View style={styles.headerContent}>
            <View>
              <Title style={[styles.headerTitle, {color: theme.colors.onPrimary}]}>
                🌾 Crop Advisory
              </Title>
              <Paragraph style={[styles.headerSubtitle, {color: theme.colors.onPrimary}]}>
                Personalized farming guidance based on weather & crop conditions
              </Paragraph>
            </View>
            <Icon name="weather-partly-cloudy" size={60} color="white" />
          </View>
        </LinearGradient>

        {/* Weather Section */}
        {weatherData && (
          <Card style={[styles.weatherCard, {backgroundColor: theme.colors.surface}]}>
            <Card.Content>
              <Title style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
                Current Weather
              </Title>
              <View style={styles.weatherInfo}>
                <View style={styles.currentWeather}>
                  <Text style={styles.weatherIcon}>{getWeatherIcon(weatherData.condition)}</Text>
                  <View>
                    <Text style={[styles.temperature, {color: theme.colors.onSurface}]}>
                      {weatherData.temperature}°C
                    </Text>
                    <Text style={[styles.weatherCondition, {color: theme.colors.onSurfaceVariant}]}>
                      {weatherData.condition}
                    </Text>
                  </View>
                </View>
                <View style={styles.weatherDetails}>
                  <View style={styles.weatherDetail}>
                    <Icon name="water-percent" size={20} color={theme.colors.primary} />
                    <Text style={[styles.weatherDetailText, {color: theme.colors.onSurfaceVariant}]}>
                      {weatherData.humidity}%
                    </Text>
                  </View>
                  <View style={styles.weatherDetail}>
                    <Icon name="weather-windy" size={20} color={theme.colors.primary} />
                    <Text style={[styles.weatherDetailText, {color: theme.colors.onSurfaceVariant}]}>
                      {weatherData.windSpeed} km/h
                    </Text>
                  </View>
                </View>
              </View>
              
              {/* Weather Forecast Chart */}
              <View style={styles.forecastContainer}>
                <Text style={[styles.forecastTitle, {color: theme.colors.onSurface}]}>
                  5-Day Forecast
                </Text>
                <LineChart
                  data={{
                    labels: weatherData.forecast.map(f => f.day),
                    datasets: [{
                      data: weatherData.forecast.map(f => f.temp)
                    }]
                  }}
                  width={Dimensions.get('window').width - 80}
                  height={180}
                  chartConfig={{
                    backgroundColor: theme.colors.surface,
                    backgroundGradientFrom: theme.colors.surface,
                    backgroundGradientTo: theme.colors.surface,
                    decimalPlaces: 0,
                    color: (opacity = 1) => `rgba(46, 125, 50, ${opacity})`,
                    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                    style: {
                      borderRadius: 16
                    }
                  }}
                  bezier
                  style={styles.chart}
                />
              </View>
            </Card.Content>
          </Card>
        )}

        {/* Crop Filter */}
        <View style={styles.filterContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {crops.map((crop) => (
              <TouchableOpacity
                key={crop}
                style={[
                  styles.filterChip,
                  selectedCrop === crop && {backgroundColor: theme.colors.primary}
                ]}
                onPress={() => setSelectedCrop(crop)}
              >
                <Text style={[
                  styles.filterChipText,
                  selectedCrop === crop && {color: theme.colors.onPrimary}
                ]}>
                  {crop === 'all' ? 'All Crops' : crop.charAt(0).toUpperCase() + crop.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Crop Advisory */}
        <View style={styles.section}>
          <Title style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
            Crop Recommendations
          </Title>
          {filteredAdvisory.map((advice) => (
            <Card key={advice.id} style={[styles.adviceCard, {backgroundColor: theme.colors.surface}]}>
              <Card.Content>
                <View style={styles.adviceHeader}>
                  <Text style={styles.cropIcon}>{advice.icon}</Text>
                  <View style={styles.adviceInfo}>
                    <Text style={[styles.cropName, {color: theme.colors.onSurface}]}>
                      {advice.crop}
                    </Text>
                    <Chip 
                      mode="outlined" 
                      style={[styles.priorityChip, {borderColor: getPriorityColor(advice.priority)}]}
                      textStyle={{color: getPriorityColor(advice.priority)}}
                    >
                      {advice.priority.toUpperCase()}
                    </Chip>
                  </View>
                </View>
                <Text style={[styles.adviceTitle, {color: theme.colors.onSurface}]}>
                  {advice.title}
                </Text>
                <Text style={[styles.adviceDescription, {color: theme.colors.onSurfaceVariant}]}>
                  {advice.description}
                </Text>
                <View style={styles.recommendationContainer}>
                  <Icon name="lightbulb-on" size={20} color={theme.colors.primary} />
                  <Text style={[styles.recommendation, {color: theme.colors.primary}]}>
                    {advice.recommendation}
                  </Text>
                </View>
              </Card.Content>
            </Card>
          ))}
        </View>

        {/* Pest Alerts */}
        <View style={styles.section}>
          <Title style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
            🚨 Pest Alerts
          </Title>
          {pestAlerts.map((alert) => (
            <Card key={alert.id} style={[styles.alertCard, {backgroundColor: theme.colors.surface}]}>
              <Card.Content>
                <View style={styles.alertHeader}>
                  <Text style={styles.pestIcon}>{alert.icon}</Text>
                  <View style={styles.alertInfo}>
                    <Text style={[styles.alertCrop, {color: theme.colors.onSurface}]}>
                      {alert.crop}
                    </Text>
                    <Chip 
                      mode="outlined" 
                      style={[styles.severityChip, {borderColor: getSeverityColor(alert.severity)}]}
                      textStyle={{color: getSeverityColor(alert.severity)}}
                    >
                      {alert.severity.toUpperCase()}
                    </Chip>
                  </View>
                </View>
                <Text style={[styles.pestName, {color: theme.colors.onSurface}]}>
                  {alert.pest}
                </Text>
                <Text style={[styles.alertDescription, {color: theme.colors.onSurfaceVariant}]}>
                  {alert.description}
                </Text>
                <View style={styles.actionContainer}>
                  <Icon name="alert-circle" size={20} color={theme.colors.error} />
                  <Text style={[styles.actionText, {color: theme.colors.error}]}>
                    {alert.action}
                  </Text>
                </View>
              </Card.Content>
            </Card>
          ))}
        </View>

        {/* Farming Tips */}
        <View style={styles.section}>
          <Title style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
            💡 Farming Tips
          </Title>
          {farmingTips.map((tip) => (
            <Card key={tip.id} style={[styles.tipCard, {backgroundColor: theme.colors.surface}]}>
              <Card.Content>
                <View style={styles.tipHeader}>
                  <Text style={styles.tipIcon}>{tip.icon}</Text>
                  <View style={styles.tipInfo}>
                    <Text style={[styles.tipTitle, {color: theme.colors.onSurface}]}>
                      {tip.title}
                    </Text>
                    <Chip mode="outlined" style={styles.categoryChip}>
                      {tip.category}
                    </Chip>
                  </View>
                </View>
                <Text style={[styles.tipDescription, {color: theme.colors.onSurfaceVariant}]}>
                  {tip.description}
                </Text>
              </Card.Content>
            </Card>
          ))}
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Ask Question FAB */}
      <FAB
        icon="plus"
        style={[styles.fab, {backgroundColor: theme.colors.primary}]}
        onPress={() => setAskQuestionModal(true)}
      />

      {/* Ask Question Modal */}
      <Portal>
        <Modal
          visible={askQuestionModal}
          onDismiss={() => setAskQuestionModal(false)}
          contentContainerStyle={[styles.modal, {backgroundColor: theme.colors.surface}]}
        >
          <Title style={[styles.modalTitle, {color: theme.colors.onSurface}]}>
            Ask Farming Question
          </Title>
          <Paragraph style={[styles.modalSubtitle, {color: theme.colors.onSurfaceVariant}]}>
            Get personalized advice from our farming experts
          </Paragraph>
          
          <TextInput
            mode="outlined"
            placeholder="Describe your farming question or concern..."
            value={question}
            onChangeText={setQuestion}
            multiline
            numberOfLines={4}
            style={styles.questionInput}
            outlineColor={theme.colors.outline}
            activeOutlineColor={theme.colors.primary}
            textColor={theme.colors.onSurface}
          />
          
          <View style={styles.modalButtons}>
            <Button
              mode="outlined"
              onPress={() => setAskQuestionModal(false)}
              style={styles.modalButton}
            >
              Cancel
            </Button>
            <Button
              mode="contained"
              onPress={handleAskQuestion}
              disabled={!question.trim()}
              style={[styles.modalButton, {backgroundColor: theme.colors.primary}]}
            >
              Submit Question
            </Button>
          </View>
        </Modal>
      </Portal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    opacity: 0.9,
  },
  weatherCard: {
    margin: 20,
    marginTop: -20,
    elevation: 4,
    borderRadius: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  weatherInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  currentWeather: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  weatherIcon: {
    fontSize: 48,
    marginRight: 16,
  },
  temperature: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  weatherCondition: {
    fontSize: 16,
  },
  weatherDetails: {
    alignItems: 'flex-end',
  },
  weatherDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  weatherDetailText: {
    marginLeft: 8,
    fontSize: 14,
  },
  forecastContainer: {
    marginTop: 20,
  },
  forecastTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  filterContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F0F0F0',
    marginRight: 12,
  },
  filterChipText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  adviceCard: {
    marginBottom: 16,
    elevation: 2,
    borderRadius: 12,
  },
  adviceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  cropIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  adviceInfo: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cropName: {
    fontSize: 18,
    fontWeight: '600',
  },
  priorityChip: {
    height: 24,
  },
  adviceTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  adviceDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  recommendationContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F8F9FA',
    padding: 12,
    borderRadius: 8,
  },
  recommendation: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '500',
  },
  alertCard: {
    marginBottom: 16,
    elevation: 2,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#FF6B6B',
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  pestIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  alertInfo: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  alertCrop: {
    fontSize: 18,
    fontWeight: '600',
  },
  severityChip: {
    height: 24,
  },
  pestName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  alertDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  actionContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFF5F5',
    padding: 12,
    borderRadius: 8,
  },
  actionText: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '500',
  },
  tipCard: {
    marginBottom: 16,
    elevation: 2,
    borderRadius: 12,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  tipIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  tipInfo: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tipTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  categoryChip: {
    height: 24,
  },
  tipDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  bottomSpacing: {
    height: 100,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
  modal: {
    backgroundColor: 'white',
    padding: 20,
    margin: 20,
    borderRadius: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  modalSubtitle: {
    marginBottom: 20,
  },
  questionInput: {
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalButton: {
    flex: 1,
    marginHorizontal: 8,
  },
});

export default AdvisoryScreen;
