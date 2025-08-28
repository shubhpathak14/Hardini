import React, {useState} from 'react';
import {View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, KeyboardAvoidingView, Platform} from 'react-native';
import {useTheme} from '../../contexts/ThemeContext';
import {useLanguage} from '../../contexts/LanguageContext';
import {useAuth} from '../../contexts/AuthContext';
import {useNavigation} from '@react-navigation/native';
import {TextInput, Button, Card, Title, Paragraph, HelperText} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import PhoneInput from 'react-native-phone-number-input';

const LoginScreen = () => {
  const {theme} = useTheme();
  const {t} = useLanguage();
  const {login} = useAuth();
  const navigation = useNavigation();
  
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (phoneNumber.length < 10) {
      newErrors.phoneNumber = 'Please enter a valid phone number';
    }
    
    if (!password.trim()) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;
    
    setIsLoading(true);
    try {
      const success = await login(phoneNumber, password);
      if (success) {
        // Navigation will be handled by AuthContext
      } else {
        Alert.alert('Login Failed', 'Invalid phone number or password. Please try again.');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = () => {
    navigation.navigate('ForgotPassword');
  };

  const handleRegister = () => {
    navigation.navigate('Register');
  };

  return (
    <KeyboardAvoidingView 
      style={[styles.container, {backgroundColor: theme.colors.background}]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <LinearGradient 
          colors={[theme.colors.primary, theme.colors.primaryVariant]} 
          style={styles.header}
        >
          <Icon name="leaf" size={80} color="white" />
          <Title style={[styles.appTitle, {color: theme.colors.onPrimary}]}>
            Hardini
          </Title>
          <Paragraph style={[styles.appSubtitle, {color: theme.colors.onPrimary}]}>
            Farmer's Digital Companion
          </Paragraph>
        </LinearGradient>

        <Card style={[styles.loginCard, {backgroundColor: theme.colors.surface}]}>
          <Card.Content>
            <Title style={[styles.loginTitle, {color: theme.colors.onSurface}]}>
              Welcome Back
            </Title>
            <Paragraph style={[styles.loginSubtitle, {color: theme.colors.onSurfaceVariant}]}>
              Sign in to access your farming dashboard
            </Paragraph>

            <View style={styles.inputContainer}>
              <Text style={[styles.inputLabel, {color: theme.colors.onSurface}]}>
                Phone Number
              </Text>
              <PhoneInput
                defaultCode="IN"
                layout="first"
                onChangeFormattedText={(text) => setPhoneNumber(text)}
                containerStyle={[styles.phoneInput, {borderColor: errors.phoneNumber ? theme.colors.error : theme.colors.outline}]}
                textContainerStyle={styles.phoneInputText}
                textInputStyle={[styles.phoneInputTextInput, {color: theme.colors.onSurface}]}
                codeTextStyle={[styles.phoneInputCode, {color: theme.colors.onSurface}]}
              />
              {errors.phoneNumber && (
                <HelperText type="error" visible={errors.phoneNumber}>
                  {errors.phoneNumber}
                </HelperText>
              )}
            </View>

            <View style={styles.inputContainer}>
              <Text style={[styles.inputLabel, {color: theme.colors.onSurface}]}>
                Password
              </Text>
              <TextInput
                mode="outlined"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                placeholder="Enter your password"
                right={
                  <TextInput.Icon
                    icon={showPassword ? "eye-off" : "eye"}
                    onPress={() => setShowPassword(!showPassword)}
                  />
                }
                style={styles.passwordInput}
                outlineColor={errors.password ? theme.colors.error : theme.colors.outline}
                activeOutlineColor={theme.colors.primary}
                textColor={theme.colors.onSurface}
              />
              {errors.password && (
                <HelperText type="error" visible={errors.password}>
                  {errors.password}
                </HelperText>
              )}
            </View>

            <TouchableOpacity onPress={handleForgotPassword} style={styles.forgotPassword}>
              <Text style={[styles.forgotPasswordText, {color: theme.colors.primary}]}>
                Forgot Password?
              </Text>
            </TouchableOpacity>

            <Button
              mode="contained"
              onPress={handleLogin}
              loading={isLoading}
              disabled={isLoading}
              style={[styles.loginButton, {backgroundColor: theme.colors.primary}]}
              contentStyle={styles.loginButtonContent}
            >
              Sign In
            </Button>

            <View style={styles.divider}>
              <View style={[styles.dividerLine, {backgroundColor: theme.colors.outline}]} />
              <Text style={[styles.dividerText, {color: theme.colors.onSurfaceVariant}]}>
                OR
              </Text>
              <View style={[styles.dividerLine, {backgroundColor: theme.colors.outline}]} />
            </View>

            <Button
              mode="outlined"
              onPress={handleRegister}
              style={[styles.registerButton, {borderColor: theme.colors.primary}]}
              textColor={theme.colors.primary}
            >
              Create New Account
            </Button>
          </Card.Content>
        </Card>

        <View style={styles.footer}>
          <Text style={[styles.footerText, {color: theme.colors.onSurfaceVariant}]}>
            By signing in, you agree to our Terms of Service and Privacy Policy
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
  appTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 8,
  },
  appSubtitle: {
    fontSize: 16,
    textAlign: 'center',
  },
  loginCard: {
    margin: 20,
    elevation: 4,
    borderRadius: 16,
  },
  loginTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  loginSubtitle: {
    textAlign: 'center',
    marginBottom: 24,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  phoneInput: {
    borderWidth: 1,
    borderRadius: 8,
    height: 56,
  },
  phoneInputText: {
    backgroundColor: 'transparent',
    paddingLeft: 0,
  },
  phoneInputTextInput: {
    fontSize: 16,
  },
  phoneInputCode: {
    fontSize: 16,
  },
  passwordInput: {
    height: 56,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 24,
  },
  forgotPasswordText: {
    fontSize: 14,
    fontWeight: '500',
  },
  loginButton: {
    borderRadius: 8,
    marginBottom: 20,
  },
  loginButtonContent: {
    height: 48,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    marginHorizontal: 16,
    fontSize: 14,
  },
  registerButton: {
    borderRadius: 8,
    borderWidth: 2,
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  footerText: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
  },
});

export default LoginScreen;
