import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from 'react-query';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { ThemeProvider } from './contexts/ThemeContext';

// Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import LoadingSpinner from './components/common/LoadingSpinner';

// Pages
import SplashScreen from './pages/SplashScreen';
import OnboardingScreen from './pages/OnboardingScreen';
import LanguageSelectionScreen from './pages/LanguageSelectionScreen';
import LoginScreen from './pages/auth/LoginScreen';
import RegisterScreen from './pages/auth/RegisterScreen';
import AadhaarVerificationScreen from './pages/auth/AadhaarVerificationScreen';
import ProfileSetupScreen from './pages/auth/ProfileSetupScreen';
import HomeScreen from './pages/main/HomeScreen';
import AdvisoryScreen from './pages/main/AdvisoryScreen';
import SchemesScreen from './pages/main/SchemesScreen';
import MarketplaceScreen from './pages/main/MarketplaceScreen';
import ReelsScreen from './pages/main/ReelsScreen';
import ProfileScreen from './pages/main/ProfileScreen';
import SupportScreen from './pages/main/SupportScreen';

// Protected Route Component
import ProtectedRoute from './components/auth/ProtectedRoute';

// Create React Query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <LanguageProvider>
          <AuthProvider>
            <Router>
              <div className="App min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
                <Navbar />
                <main className="flex-1">
                  <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<SplashScreen />} />
                    <Route path="/onboarding" element={<OnboardingScreen />} />
                    <Route path="/language-selection" element={<LanguageSelectionScreen />} />
                    <Route path="/login" element={<LoginScreen />} />
                    <Route path="/register" element={<RegisterScreen />} />
                    <Route path="/aadhaar-verification" element={<AadhaarVerificationScreen />} />
                    <Route path="/profile-setup" element={<ProfileSetupScreen />} />
                    
                    {/* Protected Routes */}
                    <Route path="/home" element={
                      <ProtectedRoute>
                        <HomeScreen />
                      </ProtectedRoute>
                    } />
                    <Route path="/advisory" element={
                      <ProtectedRoute>
                        <AdvisoryScreen />
                      </ProtectedRoute>
                    } />
                    <Route path="/schemes" element={
                      <ProtectedRoute>
                        <SchemesScreen />
                      </ProtectedRoute>
                    } />
                    <Route path="/marketplace" element={
                      <ProtectedRoute>
                        <MarketplaceScreen />
                      </ProtectedRoute>
                    } />
                    <Route path="/reels" element={
                      <ProtectedRoute>
                        <ReelsScreen />
                      </ProtectedRoute>
                    } />
                    <Route path="/profile" element={
                      <ProtectedRoute>
                        <ProfileScreen />
                      </ProtectedRoute>
                    } />
                    <Route path="/support" element={
                      <ProtectedRoute>
                        <SupportScreen />
                      </ProtectedRoute>
                    } />
                  </Routes>
                </main>
                <Footer />
                
                {/* Toast Notifications */}
                <Toaster
                  position="top-right"
                  toastOptions={{
                    duration: 4000,
                    style: {
                      background: '#363636',
                      color: '#fff',
                    },
                    success: {
                      duration: 3000,
                      iconTheme: {
                        primary: '#4ade80',
                        secondary: '#fff',
                      },
                    },
                    error: {
                      duration: 5000,
                      iconTheme: {
                        primary: '#ef4444',
                        secondary: '#fff',
                      },
                    },
                  }}
                />
              </div>
            </Router>
          </AuthProvider>
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
