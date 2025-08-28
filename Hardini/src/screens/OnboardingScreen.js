import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  ScrollView,
  FlatList,
} from 'react-native';
import {useTheme} from '../contexts/ThemeContext';
import {useLanguage} from '../contexts/LanguageContext';
import {useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import {setFirstLaunch} from '../utils/storage';

const {width, height} = Dimensions.get('window');

const OnboardingScreen = () => {
  const {theme} = useTheme();
  const {t, changeLanguage, getAvailableLanguages} = useLanguage();
  const navigation = useNavigation();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const flatListRef = useRef(null);

  const onboardingSlides = [
    {
      id: 1,
      title: 'Welcome to Hardini',
      subtitle: 'Your Digital Farming Companion',
      description: 'Get expert advice, weather updates, and market insights to improve your farming practices.',
      icon: '🌾',
      color: theme.colors.primary,
    },
    {
      id: 2,
      title: 'Smart Crop Advisory',
      subtitle: 'AI-Powered Recommendations',
      description: 'Receive personalized crop guidance, pest alerts, and disease management tips based on your location and crops.',
      icon: '🧠',
      color: theme.colors.secondary,
    },
    {
      id: 3,
      title: 'Government Schemes',
      subtitle: 'Stay Updated & Apply Easily',
      description: 'Get real-time information about subsidies, loans, and government schemes available for farmers.',
      icon: '🏛️',
      color: theme.colors.tertiary,
    },
    {
      id: 4,
      title: 'Digital Marketplace',
      subtitle: 'Buy & Sell Directly',
      description: 'Connect with buyers, sell your produce, and purchase quality seeds and fertilizers at competitive prices.',
      icon: '🛒',
      color: theme.colors.reelsPrimary,
    },
    {
      id: 5,
      title: 'Community & Learning',
      subtitle: 'Share & Learn Together',
      description: 'Upload farming reels, share experiences, and learn from fellow farmers across India.',
      icon: '👥',
      color: theme.colors.reelsSecondary,
    },
  ];

  const handleNext = () => {
    if (currentSlide < onboardingSlides.length - 1) {
      setCurrentSlide(currentSlide + 1);
      flatListRef.current?.scrollToIndex({
        index: currentSlide + 1,
        animated: true,
      });
    }
  };

  const handlePrevious = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
      flatListRef.current?.scrollToIndex({
        index: currentSlide - 1,
        animated: true,
      });
    }
  };

  const handleGetStarted = async () => {
    await setFirstLaunch(false);
    changeLanguage(selectedLanguage);
    navigation.replace('LanguageSelection');
  };

  const renderSlide = ({item, index}) => (
    <View style={[styles.slide, {width}]}>
      <View style={styles.slideContent}>
        <View style={[styles.iconContainer, {backgroundColor: item.color}]}>
          <Text style={styles.slideIcon}>{item.icon}</Text>
        </View>
        
        <Text style={[styles.slideTitle, {color: theme.colors.onSurface}]}>
          {item.title}
        </Text>
        
        <Text style={[styles.slideSubtitle, {color: theme.colors.primary}]}>
          {item.subtitle}
        </Text>
        
        <Text style={[styles.slideDescription, {color: theme.colors.onSurfaceVariant}]}>
          {item.description}
        </Text>
      </View>
    </View>
  );

  const renderPagination = () => (
    <View style={styles.pagination}>
      {onboardingSlides.map((_, index) => (
        <View
          key={index}
          style={[
            styles.paginationDot,
            {
              backgroundColor:
                index === currentSlide
                  ? theme.colors.primary
                  : theme.colors.outline,
            },
          ]}
        />
      ))}
    </View>
  );

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.background}]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.headerTitle, {color: theme.colors.primary}]}>
          Hardini
        </Text>
        <Text style={[styles.headerSubtitle, {color: theme.colors.onSurfaceVariant}]}>
          Farmer's Friend
        </Text>
      </View>

      {/* Slides */}
      <FlatList
        ref={flatListRef}
        data={onboardingSlides}
        renderItem={renderSlide}
        keyExtractor={(item) => item.id.toString()}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(event) => {
          const index = Math.round(event.nativeEvent.contentOffset.x / width);
          setCurrentSlide(index);
        }}
        style={styles.slidesContainer}
      />

      {/* Pagination */}
      {renderPagination()}

      {/* Language Selection */}
      <View style={styles.languageSection}>
        <Text style={[styles.languageTitle, {color: theme.colors.onSurface}]}>
          Choose Your Language
        </Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {getAvailableLanguages().slice(0, 8).map((language) => (
            <TouchableOpacity
              key={language.code}
              style={[
                styles.languageButton,
                {
                  backgroundColor:
                    selectedLanguage === language.code
                      ? theme.colors.primary
                      : theme.colors.surfaceVariant,
                  borderColor:
                    selectedLanguage === language.code
                      ? theme.colors.primary
                      : theme.colors.outline,
                },
              ]}
              onPress={() => setSelectedLanguage(language.code)}>
              <Text
                style={[
                  styles.languageText,
                  {
                    color:
                      selectedLanguage === language.code
                        ? theme.colors.onPrimary
                        : theme.colors.onSurfaceVariant,
                  },
                ]}>
                {language.nativeName}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Navigation Buttons */}
      <View style={styles.navigationContainer}>
        <View style={styles.buttonRow}>
          {currentSlide > 0 && (
            <TouchableOpacity
              style={[styles.navButton, {borderColor: theme.colors.outline}]}
              onPress={handlePrevious}>
              <Icon name="chevron-left" size={24} color={theme.colors.onSurface} />
              <Text style={[styles.navButtonText, {color: theme.colors.onSurface}]}>
                Previous
              </Text>
            </TouchableOpacity>
          )}

          {currentSlide < onboardingSlides.length - 1 ? (
            <TouchableOpacity
              style={[styles.navButton, {backgroundColor: theme.colors.primary}]}
              onPress={handleNext}>
              <Text style={[styles.navButtonText, {color: theme.colors.onPrimary}]}>
                Next
              </Text>
              <Icon name="chevron-right" size={24} color={theme.colors.onPrimary} />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[styles.navButton, {backgroundColor: theme.colors.primary}]}
              onPress={handleGetStarted}>
              <Text style={[styles.navButtonText, {color: theme.colors.onPrimary}]}>
                Get Started
              </Text>
              <Icon name="arrow-right" size={24} color={theme.colors.onPrimary} />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    opacity: 0.8,
  },
  slidesContainer: {
    flex: 1,
  },
  slide: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  slideContent: {
    alignItems: 'center',
    maxWidth: 300,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  slideIcon: {
    fontSize: 48,
  },
  slideTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  slideSubtitle: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 15,
  },
  slideDescription: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  languageSection: {
    paddingHorizontal: 30,
    paddingBottom: 20,
  },
  languageTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    textAlign: 'center',
  },
  languageButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 25,
    marginRight: 10,
    borderWidth: 1,
    minWidth: 80,
    alignItems: 'center',
  },
  languageText: {
    fontSize: 14,
    fontWeight: '500',
  },
  navigationContainer: {
    paddingHorizontal: 30,
    paddingBottom: 40,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 15,
    borderRadius: 12,
    borderWidth: 1,
    minWidth: 120,
    justifyContent: 'center',
  },
  navButtonText: {
    fontSize: 16,
    fontWeight: '600',
    marginHorizontal: 8,
  },
});

export default OnboardingScreen;
