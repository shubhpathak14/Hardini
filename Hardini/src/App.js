import React, {useEffect, useState} from 'react';
import {StatusBar, LogBox} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createDrawerNavigator} from '@react-navigation/drawer';
import {Provider as PaperProvider} from 'react-native-paper';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import FlashMessage from 'react-native-flash-message';

// Import screens
import SplashScreen from './screens/SplashScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import LoginScreen from './screens/auth/LoginScreen';
import RegisterScreen from './screens/auth/RegisterScreen';
import AadhaarVerificationScreen from './screens/auth/AadhaarVerificationScreen';
import LanguageSelectionScreen from './screens/auth/LanguageSelectionScreen';
import ProfileSetupScreen from './screens/auth/ProfileSetupScreen';

// Main app screens
import HomeScreen from './screens/main/HomeScreen';
import AdvisoryScreen from './screens/main/AdvisoryScreen';
import SchemesScreen from './screens/main/SchemesScreen';
import MarketplaceScreen from './screens/main/MarketplaceScreen';
import ReelsScreen from './screens/main/ReelsScreen';
import ProfileScreen from './screens/main/ProfileScreen';
import SupportScreen from './screens/main/SupportScreen';

// Import components
import CustomDrawerContent from './components/navigation/CustomDrawerContent';
import CustomTabBar from './components/navigation/CustomTabBar';

// Import context and hooks
import {AuthProvider, useAuth} from './contexts/AuthContext';
import {LanguageProvider, useLanguage} from './contexts/LanguageContext';
import {ThemeProvider, useTheme} from './contexts/ThemeContext';

// Import utils
import {checkFirstLaunch} from './utils/storage';
import {theme} from './theme';

// Ignore specific warnings
LogBox.ignoreLogs(['Reanimated 2']);

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

// Main Tab Navigator
const MainTabNavigator = () => {
  const {t} = useLanguage();
  
  return (
    <Tab.Navigator
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}>
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{
          title: t('home'),
          tabBarIcon: 'home',
        }}
      />
      <Tab.Screen 
        name="Advisory" 
        component={AdvisoryScreen}
        options={{
          title: t('advisory'),
          tabBarIcon: 'leaf',
        }}
      />
      <Tab.Screen 
        name="Schemes" 
        component={SchemesScreen}
        options={{
          title: t('schemes'),
          tabBarIcon: 'government',
        }}
      />
      <Tab.Screen 
        name="Marketplace" 
        component={MarketplaceScreen}
        options={{
          title: t('marketplace'),
          tabBarIcon: 'shopping',
        }}
      />
      <Tab.Screen 
        name="Reels" 
        component={ReelsScreen}
        options={{
          title: t('reels'),
          tabBarIcon: 'video',
        }}
      />
    </Tab.Navigator>
  );
};

// Main Drawer Navigator
const MainDrawerNavigator = () => {
  const {t} = useLanguage();
  
  return (
    <Drawer.Navigator
      drawerContent={props => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
      }}>
      <Drawer.Screen 
        name="MainTabs" 
        component={MainTabNavigator}
        options={{
          title: t('home'),
        }}
      />
      <Drawer.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{
          title: t('profile'),
        }}
      />
      <Drawer.Screen 
        name="Support" 
        component={SupportScreen}
        options={{
          title: t('support'),
        }}
      />
    </Drawer.Navigator>
  );
};

// Auth Navigator
const AuthNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="AadhaarVerification" component={AadhaarVerificationScreen} />
      <Stack.Screen name="LanguageSelection" component={LanguageSelectionScreen} />
      <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} />
    </Stack.Navigator>
  );
};

// Main App Navigator
const AppNavigator = () => {
  const {isAuthenticated, isLoading} = useAuth();
  const [isFirstLaunch, setIsFirstLaunch] = useState(null);

  useEffect(() => {
    const checkLaunch = async () => {
      const firstLaunch = await checkFirstLaunch();
      setIsFirstLaunch(firstLaunch);
    };
    checkLaunch();
  }, []);

  if (isLoading || isFirstLaunch === null) {
    return <SplashScreen />;
  }

  if (isFirstLaunch) {
    return <OnboardingScreen />;
  }

  if (!isAuthenticated) {
    return <AuthNavigator />;
  }

  return <MainDrawerNavigator />;
};

// Main App Component
const AppContent = () => {
  const {theme: currentTheme} = useTheme();
  
  return (
    <PaperProvider theme={currentTheme}>
      <StatusBar 
        barStyle="light-content" 
        backgroundColor={currentTheme.colors.primary}
      />
      <NavigationContainer theme={currentTheme}>
        <AppNavigator />
      </NavigationContainer>
      <FlashMessage position="top" />
    </PaperProvider>
  );
};

// Root App Component
const App = () => {
  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <SafeAreaProvider>
        <ThemeProvider>
          <LanguageProvider>
            <AuthProvider>
              <AppContent />
            </AuthProvider>
          </LanguageProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

export default App;
