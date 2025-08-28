import React, {useEffect} from 'react';
import {View, Text, StyleSheet, Dimensions} from 'react-native';
import {useTheme} from '../contexts/ThemeContext';
import {useLanguage} from '../contexts/LanguageContext';
import LottieView from 'react-native-lottie';
import LinearGradient from 'react-native-linear-gradient';

const {width, height} = Dimensions.get('window');

const SplashScreen = () => {
  const {theme} = useTheme();
  const {t} = useLanguage();

  return (
    <LinearGradient
      colors={[theme.colors.primary, theme.colors.primaryVariant]}
      style={styles.container}>
      <View style={styles.content}>
        {/* App Logo/Icon */}
        <View style={styles.logoContainer}>
          <View style={[styles.logo, {backgroundColor: theme.colors.onPrimary}]}>
            <Text style={[styles.logoText, {color: theme.colors.primary}]}>
              H
            </Text>
          </View>
        </View>

        {/* App Name */}
        <Text style={[styles.appName, {color: theme.colors.onPrimary}]}>
          Hardini
        </Text>

        {/* Tagline */}
        <Text style={[styles.tagline, {color: theme.colors.onPrimary}]}>
          Farmer's Digital Companion
        </Text>

        {/* Loading Animation */}
        <View style={styles.loadingContainer}>
          <LottieView
            source={require('../../assets/animations/farming-loading.json')}
            autoPlay
            loop
            style={styles.loadingAnimation}
          />
        </View>

        {/* Loading Text */}
        <Text style={[styles.loadingText, {color: theme.colors.onPrimary}]}>
          {t('loading')}...
        </Text>

        {/* Features Preview */}
        <View style={styles.featuresContainer}>
          <View style={styles.featureItem}>
            <Text style={[styles.featureText, {color: theme.colors.onPrimary}]}>
              🌾 Crop Advisory
            </Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={[styles.featureText, {color: theme.colors.onPrimary}]}>
              🌤️ Weather Updates
            </Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={[styles.featureText, {color: theme.colors.onPrimary}]}>
              🏛️ Government Schemes
            </Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={[styles.featureText, {color: theme.colors.onPrimary}]}>
              🛒 Marketplace
            </Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={[styles.featureText, {color: theme.colors.onPrimary}]}>
              📱 Reels & Community
            </Text>
          </View>
        </View>

        {/* Version Info */}
        <View style={styles.versionContainer}>
          <Text style={[styles.versionText, {color: theme.colors.onPrimary}]}>
            Version 1.0.0
          </Text>
          <Text style={[styles.copyrightText, {color: theme.colors.onPrimary}]}>
            © 2024 Hardini. All rights reserved.
          </Text>
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  logoContainer: {
    marginBottom: 30,
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  logoText: {
    fontSize: 48,
    fontWeight: 'bold',
  },
  appName: {
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  tagline: {
    fontSize: 16,
    marginBottom: 40,
    textAlign: 'center',
    opacity: 0.9,
    fontStyle: 'italic',
  },
  loadingContainer: {
    marginBottom: 20,
  },
  loadingAnimation: {
    width: 120,
    height: 120,
  },
  loadingText: {
    fontSize: 18,
    fontWeight: '500',
    marginBottom: 40,
    textAlign: 'center',
  },
  featuresContainer: {
    marginBottom: 40,
    alignItems: 'center',
  },
  featureItem: {
    marginBottom: 8,
  },
  featureText: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
    opacity: 0.9,
  },
  versionContainer: {
    position: 'absolute',
    bottom: 40,
    alignItems: 'center',
  },
  versionText: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 5,
    opacity: 0.8,
  },
  copyrightText: {
    fontSize: 12,
    opacity: 0.7,
  },
});

export default SplashScreen;
