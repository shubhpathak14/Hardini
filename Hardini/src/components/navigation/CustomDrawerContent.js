import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import {useTheme} from '../../contexts/ThemeContext';
import {useLanguage} from '../../contexts/LanguageContext';
import {useAuth} from '../../contexts/AuthContext';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {DrawerContentScrollView} from '@react-navigation/drawer';

const CustomDrawerContent = (props) => {
  const {theme} = useTheme();
  const {t, currentLanguage, changeLanguage, getAvailableLanguages} = useLanguage();
  const {user, logout} = useAuth();

  const handleLogout = async () => {
    await logout();
    props.navigation.closeDrawer();
  };

  const handleLanguageChange = (languageCode) => {
    changeLanguage(languageCode);
  };

  const getLanguageName = (code) => {
    const languages = getAvailableLanguages();
    const language = languages.find(lang => lang.code === code);
    return language ? language.nativeName : code.toUpperCase();
  };

  const menuItems = [
    {
      title: t('home'),
      icon: 'home',
      onPress: () => props.navigation.navigate('MainTabs'),
    },
    {
      title: t('profile'),
      icon: 'account',
      onPress: () => props.navigation.navigate('Profile'),
    },
    {
      title: t('advisory'),
      icon: 'leaf',
      onPress: () => props.navigation.navigate('MainTabs', {screen: 'Advisory'}),
    },
    {
      title: t('schemes'),
      icon: 'government',
      onPress: () => props.navigation.navigate('MainTabs', {screen: 'Schemes'}),
    },
    {
      title: t('marketplace'),
      icon: 'shopping',
      onPress: () => props.navigation.navigate('MainTabs', {screen: 'Marketplace'}),
    },
    {
      title: t('reels'),
      icon: 'video',
      onPress: () => props.navigation.navigate('MainTabs', {screen: 'Reels'}),
    },
    {
      title: t('support'),
      icon: 'help-circle',
      onPress: () => props.navigation.navigate('Support'),
    },
    {
      title: t('settings'),
      icon: 'cog',
      onPress: () => props.navigation.navigate('Settings'),
    },
  ];

  return (
    <DrawerContentScrollView
      {...props}
      style={[styles.container, {backgroundColor: theme.colors.surface}]}>
      {/* User Profile Section */}
      <View style={[styles.profileSection, {backgroundColor: theme.colors.primary}]}>
        <View style={styles.profileImageContainer}>
          {user?.profileImage ? (
            <Image source={{uri: user.profileImage}} style={styles.profileImage} />
          ) : (
            <View style={[styles.profileImagePlaceholder, {backgroundColor: theme.colors.onPrimary}]}>
              <Icon name="account" size={40} color={theme.colors.primary} />
            </View>
          )}
        </View>
        <Text style={[styles.userName, {color: theme.colors.onPrimary}]}>
          {user?.name || 'Farmer User'}
        </Text>
        <Text style={[styles.userLocation, {color: theme.colors.onPrimary}]}>
          {user?.village}, {user?.district}
        </Text>
        <View style={styles.verificationBadge}>
          <Icon
            name={user?.isVerified ? 'check-circle' : 'clock'}
            size={16}
            color={theme.colors.onPrimary}
          />
          <Text style={[styles.verificationText, {color: theme.colors.onPrimary}]}>
            {user?.isVerified ? 'Verified' : 'Pending Verification'}
          </Text>
        </View>
      </View>

      {/* Menu Items */}
      <View style={styles.menuSection}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.menuItem}
            onPress={item.onPress}>
            <Icon
              name={item.icon}
              size={24}
              color={theme.colors.onSurfaceVariant}
              style={styles.menuIcon}
            />
            <Text style={[styles.menuText, {color: theme.colors.onSurface}]}>
              {item.title}
            </Text>
            <Icon
              name="chevron-right"
              size={20}
              color={theme.colors.onSurfaceVariant}
            />
          </TouchableOpacity>
        ))}
      </View>

      {/* Language Selection */}
      <View style={styles.languageSection}>
        <Text style={[styles.sectionTitle, {color: theme.colors.onSurfaceVariant}]}>
          {t('languageSelection')}
        </Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {getAvailableLanguages().slice(0, 6).map((language) => (
            <TouchableOpacity
              key={language.code}
              style={[
                styles.languageButton,
                {
                  backgroundColor:
                    currentLanguage === language.code
                      ? theme.colors.primary
                      : theme.colors.surfaceVariant,
                },
              ]}
              onPress={() => handleLanguageChange(language.code)}>
              <Text
                style={[
                  styles.languageText,
                  {
                    color:
                      currentLanguage === language.code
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

      {/* App Info */}
      <View style={styles.appInfoSection}>
        <Text style={[styles.appName, {color: theme.colors.primary}]}>
          Hardini
        </Text>
        <Text style={[styles.appVersion, {color: theme.colors.onSurfaceVariant}]}>
          Version 1.0.0
        </Text>
        <Text style={[styles.appTagline, {color: theme.colors.onSurfaceVariant}]}>
          Farmer's Digital Companion
        </Text>
      </View>

      {/* Logout Button */}
      <TouchableOpacity
        style={[styles.logoutButton, {backgroundColor: theme.colors.error}]}
        onPress={handleLogout}>
        <Icon name="logout" size={20} color={theme.colors.onError} />
        <Text style={[styles.logoutText, {color: theme.colors.onError}]}>
          {t('logout')}
        </Text>
      </TouchableOpacity>
    </DrawerContentScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  profileSection: {
    padding: 20,
    alignItems: 'center',
    paddingBottom: 30,
  },
  profileImageContainer: {
    marginBottom: 15,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  profileImagePlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    textAlign: 'center',
  },
  userLocation: {
    fontSize: 14,
    marginBottom: 10,
    textAlign: 'center',
    opacity: 0.9,
  },
  verificationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  verificationText: {
    fontSize: 12,
    marginLeft: 5,
    fontWeight: '500',
  },
  menuSection: {
    paddingTop: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.05)',
  },
  menuIcon: {
    marginRight: 15,
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
  },
  languageSection: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.05)',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 15,
  },
  languageButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    minWidth: 60,
    alignItems: 'center',
  },
  languageText: {
    fontSize: 12,
    fontWeight: '500',
  },
  appInfoSection: {
    padding: 20,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.05)',
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  appVersion: {
    fontSize: 14,
    marginBottom: 5,
  },
  appTagline: {
    fontSize: 12,
    fontStyle: 'italic',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 20,
    paddingVertical: 15,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});

export default CustomDrawerContent;
