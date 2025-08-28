import React, {useState} from 'react';
import {View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, KeyboardAvoidingView, Platform} from 'react-native';
import {useTheme} from '../../contexts/ThemeContext';
import {useLanguage} from '../../contexts/LanguageContext';
import {useAuth} from '../../contexts/AuthContext';
import {useNavigation} from '@react-navigation/native';
import {TextInput, Button, Card, Title, Paragraph, HelperText, Checkbox} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import PhoneInput from 'react-native-phone-number-input';

const RegisterScreen = () => {
  const {theme} = useTheme();
  const {t} = useLanguage();
  const {register} = useAuth();
  const navigation = useNavigation();
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
    aadhaarNumber: '',
    password: '',
    confirmPassword: '',
    state: '',
    district: '',
    village: '',
    landSize: '',
    crops: '',
    language: 'en'
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const updateFormData = (field, value) => {
    setFormData(prev => ({...prev, [field]: value}));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({...prev, [field]: ''}));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (formData.phoneNumber.length < 10) {
      newErrors.phoneNumber = 'Please enter a valid phone number';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.aadhaarNumber.trim()) {
      newErrors.aadhaarNumber = 'Aadhaar number is required';
    } else if (formData.aadhaarNumber.length !== 12) {
      newErrors.aadhaarNumber = 'Aadhaar number must be 12 digits';
    }
    
    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (!formData.state.trim()) {
      newErrors.state = 'State is required';
    }
    
    if (!formData.district.trim()) {
      newErrors.district = 'District is required';
    }
    
    if (!formData.village.trim()) {
      newErrors.village = 'Village is required';
    }
    
    if (!formData.landSize.trim()) {
      newErrors.landSize = 'Land size is required';
    }
    
    if (!acceptedTerms) {
      newErrors.terms = 'Please accept the terms and conditions';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validateForm()) return;
    
    setIsLoading(true);
    try {
      const success = await register(formData);
      if (success) {
        Alert.alert('Success', 'Registration successful! Please verify your Aadhaar to complete setup.');
        navigation.navigate('AadhaarVerification', {aadhaarNumber: formData.aadhaarNumber});
      } else {
        Alert.alert('Registration Failed', 'Something went wrong. Please try again.');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = () => {
    navigation.navigate('Login');
  };

  const states = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
    'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
    'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
    'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
    'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
  ];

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
          <Icon name="account-plus" size={80} color="white" />
          <Title style={[styles.appTitle, {color: theme.colors.onPrimary}]}>
            Join Hardini
          </Title>
          <Paragraph style={[styles.appSubtitle, {color: theme.colors.onPrimary}]}>
            Start your digital farming journey today
          </Paragraph>
        </LinearGradient>

        <Card style={[styles.registerCard, {backgroundColor: theme.colors.surface}]}>
          <Card.Content>
            <Title style={[styles.registerTitle, {color: theme.colors.onSurface}]}>
              Create Account
            </Title>
            <Paragraph style={[styles.registerSubtitle, {color: theme.colors.onSurfaceVariant}]}>
              Fill in your details to get started
            </Paragraph>

            {/* Personal Information */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
                Personal Information
              </Text>
              
              <View style={styles.row}>
                <View style={[styles.inputContainer, {flex: 1, marginRight: 8}]}>
                  <Text style={[styles.inputLabel, {color: theme.colors.onSurface}]}>
                    First Name
                  </Text>
                  <TextInput
                    mode="outlined"
                    value={formData.firstName}
                    onChangeText={(text) => updateFormData('firstName', text)}
                    placeholder="Enter first name"
                    style={styles.textInput}
                    outlineColor={errors.firstName ? theme.colors.error : theme.colors.outline}
                    activeOutlineColor={theme.colors.primary}
                    textColor={theme.colors.onSurface}
                  />
                  {errors.firstName && (
                    <HelperText type="error" visible={errors.firstName}>
                      {errors.firstName}
                    </HelperText>
                  )}
                </View>
                
                <View style={[styles.inputContainer, {flex: 1, marginLeft: 8}]}>
                  <Text style={[styles.inputLabel, {color: theme.colors.onSurface}]}>
                    Last Name
                  </Text>
                  <TextInput
                    mode="outlined"
                    value={formData.lastName}
                    onChangeText={(text) => updateFormData('lastName', text)}
                    placeholder="Enter last name"
                    style={styles.textInput}
                    outlineColor={errors.lastName ? theme.colors.error : theme.colors.outline}
                    activeOutlineColor={theme.colors.primary}
                    textColor={theme.colors.onSurface}
                  />
                  {errors.lastName && (
                    <HelperText type="error" visible={errors.lastName}>
                      {errors.lastName}
                    </HelperText>
                  )}
                </View>
              </View>

              <View style={styles.inputContainer}>
                <Text style={[styles.inputLabel, {color: theme.colors.onSurface}]}>
                  Phone Number
                </Text>
                <PhoneInput
                  defaultCode="IN"
                  layout="first"
                  onChangeFormattedText={(text) => updateFormData('phoneNumber', text)}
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
                  Email (Optional)
                </Text>
                <TextInput
                  mode="outlined"
                  value={formData.email}
                  onChangeText={(text) => updateFormData('email', text)}
                  placeholder="Enter email address"
                  keyboardType="email-address"
                  style={styles.textInput}
                  outlineColor={errors.email ? theme.colors.error : theme.colors.outline}
                  activeOutlineColor={theme.colors.primary}
                  textColor={theme.colors.onSurface}
                />
                {errors.email && (
                  <HelperText type="error" visible={errors.email}>
                    {errors.email}
                  </HelperText>
                )}
              </View>

              <View style={styles.inputContainer}>
                <Text style={[styles.inputLabel, {color: theme.colors.onSurface}]}>
                  Aadhaar Number
                </Text>
                <TextInput
                  mode="outlined"
                  value={formData.aadhaarNumber}
                  onChangeText={(text) => updateFormData('aadhaarNumber', text.replace(/\D/g, ''))}
                  placeholder="Enter 12-digit Aadhaar number"
                  keyboardType="numeric"
                  maxLength={12}
                  style={styles.textInput}
                  outlineColor={errors.aadhaarNumber ? theme.colors.error : theme.colors.outline}
                  activeOutlineColor={theme.colors.primary}
                  textColor={theme.colors.onSurface}
                />
                {errors.aadhaarNumber && (
                  <HelperText type="error" visible={errors.aadhaarNumber}>
                    {errors.aadhaarNumber}
                  </HelperText>
                )}
              </View>
            </View>

            {/* Location Information */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
                Location & Farming Details
              </Text>
              
              <View style={styles.inputContainer}>
                <Text style={[styles.inputLabel, {color: theme.colors.onSurface}]}>
                  State
                </Text>
                <TextInput
                  mode="outlined"
                  value={formData.state}
                  onChangeText={(text) => updateFormData('state', text)}
                  placeholder="Select your state"
                  style={styles.textInput}
                  outlineColor={errors.state ? theme.colors.error : theme.colors.outline}
                  activeOutlineColor={theme.colors.primary}
                  textColor={theme.colors.onSurface}
                />
                {errors.state && (
                  <HelperText type="error" visible={errors.state}>
                    {errors.state}
                  </HelperText>
                )}
              </View>

              <View style={styles.inputContainer}>
                <Text style={[styles.inputLabel, {color: theme.colors.onSurface}]}>
                  District
                </Text>
                <TextInput
                  mode="outlined"
                  value={formData.district}
                  onChangeText={(text) => updateFormData('district', text)}
                  placeholder="Enter your district"
                  style={styles.textInput}
                  outlineColor={errors.district ? theme.colors.error : theme.colors.outline}
                  activeOutlineColor={theme.colors.primary}
                  textColor={theme.colors.onSurface}
                />
                {errors.district && (
                  <HelperText type="error" visible={errors.district}>
                    {errors.district}
                  </HelperText>
                )}
              </View>

              <View style={styles.inputContainer}>
                <Text style={[styles.inputLabel, {color: theme.colors.onSurface}]}>
                  Village/Town
                </Text>
                <TextInput
                  mode="outlined"
                  value={formData.village}
                  onChangeText={(text) => updateFormData('village', text)}
                  placeholder="Enter your village or town"
                  style={styles.textInput}
                  outlineColor={errors.village ? theme.colors.error : theme.colors.outline}
                  activeOutlineColor={theme.colors.primary}
                  textColor={theme.colors.onSurface}
                />
                {errors.village && (
                  <HelperText type="error" visible={errors.village}>
                    {errors.village}
                  </HelperText>
                )}
              </View>

              <View style={styles.inputContainer}>
                <Text style={[styles.inputLabel, {color: theme.colors.onSurface}]}>
                  Land Size (Acres)
                </Text>
                <TextInput
                  mode="outlined"
                  value={formData.landSize}
                  onChangeText={(text) => updateFormData('landSize', text)}
                  placeholder="Enter land size in acres"
                  keyboardType="numeric"
                  style={styles.textInput}
                  outlineColor={errors.landSize ? theme.colors.error : theme.colors.outline}
                  activeOutlineColor={theme.colors.primary}
                  textColor={theme.colors.onSurface}
                />
                {errors.landSize && (
                  <HelperText type="error" visible={errors.landSize}>
                    {errors.landSize}
                  </HelperText>
                )}
              </View>

              <View style={styles.inputContainer}>
                <Text style={[styles.inputLabel, {color: theme.colors.onSurface}]}>
                  Crops Grown (Optional)
                </Text>
                <TextInput
                  mode="outlined"
                  value={formData.crops}
                  onChangeText={(text) => updateFormData('crops', text)}
                  placeholder="e.g., Wheat, Rice, Cotton"
                  style={styles.textInput}
                  outlineColor={theme.colors.outline}
                  activeOutlineColor={theme.colors.primary}
                  textColor={theme.colors.onSurface}
                />
              </View>
            </View>

            {/* Security */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
                Security
              </Text>
              
              <View style={styles.inputContainer}>
                <Text style={[styles.inputLabel, {color: theme.colors.onSurface}]}>
                  Password
                </Text>
                <TextInput
                  mode="outlined"
                  value={formData.password}
                  onChangeText={(text) => updateFormData('password', text)}
                  secureTextEntry={!showPassword}
                  placeholder="Create a strong password"
                  right={
                    <TextInput.Icon
                      icon={showPassword ? "eye-off" : "eye"}
                      onPress={() => setShowPassword(!showPassword)}
                    />
                  }
                  style={styles.textInput}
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

              <View style={styles.inputContainer}>
                <Text style={[styles.inputLabel, {color: theme.colors.onSurface}]}>
                  Confirm Password
                </Text>
                <TextInput
                  mode="outlined"
                  value={formData.confirmPassword}
                  onChangeText={(text) => updateFormData('confirmPassword', text)}
                  secureTextEntry={!showConfirmPassword}
                  placeholder="Confirm your password"
                  right={
                    <TextInput.Icon
                      icon={showConfirmPassword ? "eye-off" : "eye"}
                      onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                    />
                  }
                  style={styles.textInput}
                  outlineColor={errors.confirmPassword ? theme.colors.error : theme.colors.outline}
                  activeOutlineColor={theme.colors.primary}
                  textColor={theme.colors.onSurface}
                />
                {errors.confirmPassword && (
                  <HelperText type="error" visible={errors.confirmPassword}>
                    {errors.confirmPassword}
                  </HelperText>
                )}
              </View>
            </View>

            {/* Terms and Conditions */}
            <View style={styles.termsContainer}>
              <Checkbox
                status={acceptedTerms ? 'checked' : 'unchecked'}
                onPress={() => setAcceptedTerms(!acceptedTerms)}
                color={theme.colors.primary}
              />
              <Text style={[styles.termsText, {color: theme.colors.onSurface}]}>
                I agree to the{' '}
                <Text style={[styles.termsLink, {color: theme.colors.primary}]}>
                  Terms of Service
                </Text>
                {' '}and{' '}
                <Text style={[styles.termsLink, {color: theme.colors.primary}]}>
                  Privacy Policy
                </Text>
              </Text>
            </View>
            {errors.terms && (
              <HelperText type="error" visible={errors.terms}>
                {errors.terms}
              </HelperText>
            )}

            <Button
              mode="contained"
              onPress={handleRegister}
              loading={isLoading}
              disabled={isLoading}
              style={[styles.registerButton, {backgroundColor: theme.colors.primary}]}
              contentStyle={styles.registerButtonContent}
            >
              Create Account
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
              onPress={handleLogin}
              style={[styles.loginButton, {borderColor: theme.colors.primary}]}
              textColor={theme.colors.primary}
            >
              Already have an account? Sign In
            </Button>
          </Card.Content>
        </Card>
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
  registerCard: {
    margin: 20,
    elevation: 4,
    borderRadius: 16,
  },
  registerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  registerSubtitle: {
    textAlign: 'center',
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
    color: '#2E7D32',
  },
  row: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  inputContainer: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  textInput: {
    height: 56,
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
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  termsText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    marginLeft: 8,
  },
  termsLink: {
    fontWeight: '600',
  },
  registerButton: {
    borderRadius: 8,
    marginBottom: 20,
  },
  registerButtonContent: {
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
  loginButton: {
    borderRadius: 8,
    borderWidth: 2,
  },
});

export default RegisterScreen;
