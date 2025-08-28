import React, {useState} from 'react';
import {View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Image, Dimensions} from 'react-native';
import {useTheme} from '../../contexts/ThemeContext';
import {useLanguage} from '../../contexts/LanguageContext';
import {useAuth} from '../../contexts/AuthContext';
import {useNavigation} from '@react-navigation/native';
import {TextInput, Button, Card, Title, Paragraph, HelperText, Chip} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import {launchImageLibrary} from 'react-native-image-picker';

const ProfileSetupScreen = () => {
  const {theme} = useTheme();
  const {t} = useLanguage();
  const {updateProfile} = useAuth();
  const navigation = useNavigation();
  
  const [profileData, setProfileData] = useState({
    profilePicture: null,
    farmName: '',
    farmingExperience: '',
    primaryCrop: '',
    secondaryCrops: [],
    irrigationType: '',
    soilType: '',
    farmSize: '',
    familyMembers: '',
    annualIncome: '',
    goals: []
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const updateFormData = (field, value) => {
    setProfileData(prev => ({...prev, [field]: value}));
    if (errors[field]) {
      setErrors(prev => ({...prev, [field]: ''}));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!profileData.farmName.trim()) {
      newErrors.farmName = 'Farm name is required';
    }
    
    if (!profileData.farmingExperience.trim()) {
      newErrors.farmingExperience = 'Farming experience is required';
    }
    
    if (!profileData.primaryCrop.trim()) {
      newErrors.primaryCrop = 'Primary crop is required';
    }
    
    if (!profileData.farmSize.trim()) {
      newErrors.farmSize = 'Farm size is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSelectImage = () => {
    const options = {
      mediaType: 'photo',
      quality: 0.8,
      maxWidth: 500,
      maxHeight: 500,
    };

    launchImageLibrary(options, (response) => {
      if (response.didCancel) {
        return;
      }
      
      if (response.errorCode) {
        Alert.alert('Error', 'Failed to select image. Please try again.');
        return;
      }
      
      if (response.assets && response.assets[0]) {
        updateFormData('profilePicture', response.assets[0]);
      }
    });
  };

  const handleAddSecondaryCrop = (crop) => {
    if (crop.trim() && !profileData.secondaryCrops.includes(crop.trim())) {
      updateFormData('secondaryCrops', [...profileData.secondaryCrops, crop.trim()]);
    }
  };

  const handleRemoveSecondaryCrop = (cropToRemove) => {
    updateFormData('secondaryCrops', profileData.secondaryCrops.filter(crop => crop !== cropToRemove));
  };

  const handleAddGoal = (goal) => {
    if (goal.trim() && !profileData.goals.includes(goal.trim())) {
      updateFormData('goals', [...profileData.goals, goal.trim()]);
    }
  };

  const handleRemoveGoal = (goalToRemove) => {
    updateFormData('goals', profileData.goals.filter(goal => goal !== goalToRemove));
  };

  const handleCompleteSetup = async () => {
    if (!validateForm()) return;
    
    setIsLoading(true);
    try {
      const success = await updateProfile(profileData);
      if (success) {
        Alert.alert(
          'Profile Setup Complete!', 
          'Welcome to Hardini! Your farming journey begins now.',
          [
            {
              text: 'Get Started',
              onPress: () => navigation.navigate('MainDrawer')
            }
          ]
        );
      } else {
        Alert.alert('Error', 'Failed to save profile. Please try again.');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSkip = () => {
    Alert.alert(
      'Skip Profile Setup',
      'You can complete your profile later from the settings menu. Are you sure you want to skip?',
      [
        {
          text: 'Cancel',
          style: 'cancel'
        },
        {
          text: 'Skip',
          onPress: () => navigation.navigate('MainDrawer')
        }
      ]
    );
  };

  const irrigationTypes = [
    'Tube Well', 'Open Well', 'Canal', 'Rainfed', 'Drip Irrigation', 'Sprinkler'
  ];

  const soilTypes = [
    'Alluvial', 'Black', 'Red', 'Laterite', 'Mountain', 'Desert', 'Peaty', 'Forest'
  ];

  const experienceOptions = [
    'Less than 1 year', '1-3 years', '3-5 years', '5-10 years', '10-20 years', 'More than 20 years'
  ];

  const incomeRanges = [
    'Less than ₹50,000', '₹50,000 - ₹1,00,000', '₹1,00,000 - ₹2,00,000', 
    '₹2,00,000 - ₹5,00,000', 'More than ₹5,00,000'
  ];

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <LinearGradient 
          colors={[theme.colors.primary, theme.colors.primaryVariant]} 
          style={styles.header}
        >
          <Icon name="account-check" size={80} color="white" />
          <Title style={[styles.appTitle, {color: theme.colors.onPrimary}]}>
            Complete Your Profile
          </Title>
          <Paragraph style={[styles.appSubtitle, {color: theme.colors.onPrimary}]}>
            Help us personalize your farming experience
          </Paragraph>
        </LinearGradient>

        <Card style={[styles.profileCard, {backgroundColor: theme.colors.surface}]}>
          <Card.Content>
            <Title style={[styles.profileTitle, {color: theme.colors.onSurface}]}>
              Profile Setup
            </Title>
            <Paragraph style={[styles.profileSubtitle, {color: theme.colors.onSurfaceVariant}]}>
              Tell us about your farm and farming goals
            </Paragraph>

            {/* Profile Picture */}
            <View style={styles.profilePictureSection}>
              <Text style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
                Profile Picture
              </Text>
              <TouchableOpacity onPress={handleSelectImage} style={styles.profilePictureContainer}>
                {profileData.profilePicture ? (
                  <Image 
                    source={{uri: profileData.profilePicture.uri}} 
                    style={styles.profilePicture} 
                  />
                ) : (
                  <View style={[styles.profilePicturePlaceholder, {backgroundColor: theme.colors.primaryContainer}]}>
                    <Icon name="camera" size={40} color={theme.colors.primary} />
                    <Text style={[styles.profilePictureText, {color: theme.colors.primary}]}>
                      Add Photo
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
            </View>

            {/* Basic Farm Information */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
                Basic Information
              </Text>
              
              <View style={styles.inputContainer}>
                <Text style={[styles.inputLabel, {color: theme.colors.onSurface}]}>
                  Farm Name
                </Text>
                <TextInput
                  mode="outlined"
                  value={profileData.farmName}
                  onChangeText={(text) => updateFormData('farmName', text)}
                  placeholder="Enter your farm name"
                  style={styles.textInput}
                  outlineColor={errors.farmName ? theme.colors.error : theme.colors.outline}
                  activeOutlineColor={theme.colors.primary}
                  textColor={theme.colors.onSurface}
                />
                {errors.farmName && (
                  <HelperText type="error" visible={errors.farmName}>
                    {errors.farmName}
                  </HelperText>
                )}
              </View>

              <View style={styles.inputContainer}>
                <Text style={[styles.inputLabel, {color: theme.colors.onSurface}]}>
                  Farming Experience
                </Text>
                <TextInput
                  mode="outlined"
                  value={profileData.farmingExperience}
                  onChangeText={(text) => updateFormData('farmingExperience', text)}
                  placeholder="Select your experience level"
                  style={styles.textInput}
                  outlineColor={errors.farmingExperience ? theme.colors.error : theme.colors.outline}
                  activeOutlineColor={theme.colors.primary}
                  textColor={theme.colors.onSurface}
                />
                {errors.farmingExperience && (
                  <HelperText type="error" visible={errors.farmingExperience}>
                    {errors.farmingExperience}
                  </HelperText>
                )}
              </View>

              <View style={styles.inputContainer}>
                <Text style={[styles.inputLabel, {color: theme.colors.onSurface}]}>
                  Farm Size (Acres)
                </Text>
                <TextInput
                  mode="outlined"
                  value={profileData.farmSize}
                  onChangeText={(text) => updateFormData('farmSize', text)}
                  placeholder="Enter farm size in acres"
                  keyboardType="numeric"
                  style={styles.textInput}
                  outlineColor={errors.farmSize ? theme.colors.error : theme.colors.outline}
                  activeOutlineColor={theme.colors.primary}
                  textColor={theme.colors.onSurface}
                />
                {errors.farmSize && (
                  <HelperText type="error" visible={errors.farmSize}>
                    {errors.farmSize}
                  </HelperText>
                )}
              </View>
            </View>

            {/* Crop Information */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
                Crop Information
              </Text>
              
              <View style={styles.inputContainer}>
                <Text style={[styles.inputLabel, {color: theme.colors.onSurface}]}>
                  Primary Crop
                </Text>
                <TextInput
                  mode="outlined"
                  value={profileData.primaryCrop}
                  onChangeText={(text) => updateFormData('primaryCrop', text)}
                  placeholder="e.g., Wheat, Rice, Cotton"
                  style={styles.textInput}
                  outlineColor={errors.primaryCrop ? theme.colors.error : theme.colors.outline}
                  activeOutlineColor={theme.colors.primary}
                  textColor={theme.colors.onSurface}
                />
                {errors.primaryCrop && (
                  <HelperText type="error" visible={errors.primaryCrop}>
                    {errors.primaryCrop}
                  </HelperText>
                )}
              </View>

              <View style={styles.inputContainer}>
                <Text style={[styles.inputLabel, {color: theme.colors.onSurface}]}>
                  Secondary Crops
                </Text>
                <View style={styles.chipContainer}>
                  {profileData.secondaryCrops.map((crop, index) => (
                    <Chip
                      key={index}
                      onClose={() => handleRemoveSecondaryCrop(crop)}
                      style={styles.chip}
                      textStyle={{color: theme.colors.onSurface}}
                    >
                      {crop}
                    </Chip>
                  ))}
                </View>
                <TextInput
                  mode="outlined"
                  placeholder="Add secondary crop and press Enter"
                  onSubmitEditing={(e) => {
                    handleAddSecondaryCrop(e.nativeEvent.text);
                    e.target.clear();
                  }}
                  style={styles.textInput}
                  outlineColor={theme.colors.outline}
                  activeOutlineColor={theme.colors.primary}
                  textColor={theme.colors.onSurface}
                />
              </View>
            </View>

            {/* Farm Details */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
                Farm Details
              </Text>
              
              <View style={styles.inputContainer}>
                <Text style={[styles.inputLabel, {color: theme.colors.onSurface}]}>
                  Irrigation Type
                </Text>
                <TextInput
                  mode="outlined"
                  value={profileData.irrigationType}
                  onChangeText={(text) => updateFormData('irrigationType', text)}
                  placeholder="Select irrigation type"
                  style={styles.textInput}
                  outlineColor={theme.colors.outline}
                  activeOutlineColor={theme.colors.primary}
                  textColor={theme.colors.onSurface}
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={[styles.inputLabel, {color: theme.colors.onSurface}]}>
                  Soil Type
                </Text>
                <TextInput
                  mode="outlined"
                  value={profileData.soilType}
                  onChangeText={(text) => updateFormData('soilType', text)}
                  placeholder="Select soil type"
                  style={styles.textInput}
                  outlineColor={theme.colors.outline}
                  activeOutlineColor={theme.colors.primary}
                  textColor={theme.colors.onSurface}
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={[styles.inputLabel, {color: theme.colors.onSurface}]}>
                  Family Members in Farming
                </Text>
                <TextInput
                  mode="outlined"
                  value={profileData.familyMembers}
                  onChangeText={(text) => updateFormData('familyMembers', text)}
                  placeholder="Number of family members"
                  keyboardType="numeric"
                  style={styles.textInput}
                  outlineColor={theme.colors.outline}
                  activeOutlineColor={theme.colors.primary}
                  textColor={theme.colors.onSurface}
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={[styles.inputLabel, {color: theme.colors.onSurface}]}>
                  Annual Farm Income
                </Text>
                <TextInput
                  mode="outlined"
                  value={profileData.annualIncome}
                  onChangeText={(text) => updateFormData('annualIncome', text)}
                  placeholder="Select income range"
                  style={styles.textInput}
                  outlineColor={theme.colors.outline}
                  activeOutlineColor={theme.colors.primary}
                  textColor={theme.colors.onSurface}
                />
              </View>
            </View>

            {/* Farming Goals */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
                Farming Goals
              </Text>
              <Text style={[styles.sectionDescription, {color: theme.colors.onSurfaceVariant}]}>
                What do you want to achieve with your farming?
              </Text>
              
              <View style={styles.chipContainer}>
                {profileData.goals.map((goal, index) => (
                  <Chip
                    key={index}
                    onClose={() => handleRemoveGoal(goal)}
                    style={styles.chip}
                    textStyle={{color: theme.colors.onSurface}}
                  >
                    {goal}
                  </Chip>
                ))}
              </View>
              
              <TextInput
                mode="outlined"
                placeholder="Add your farming goal and press Enter"
                onSubmitEditing={(e) => {
                  handleAddGoal(e.nativeEvent.text);
                  e.target.clear();
                }}
                style={styles.textInput}
                outlineColor={theme.colors.outline}
                activeOutlineColor={theme.colors.primary}
                textColor={theme.colors.onSurface}
              />
            </View>

            {/* Action Buttons */}
            <View style={styles.buttonContainer}>
              <Button
                mode="outlined"
                onPress={handleSkip}
                style={[styles.skipButton, {borderColor: theme.colors.outline}]}
                textColor={theme.colors.onSurface}
              >
                Skip for Now
              </Button>
              
              <Button
                mode="contained"
                onPress={handleCompleteSetup}
                loading={isLoading}
                disabled={isLoading}
                style={[styles.completeButton, {backgroundColor: theme.colors.primary}]}
                contentStyle={styles.completeButtonContent}
              >
                Complete Setup
              </Button>
            </View>

            {/* Information */}
            <View style={styles.infoContainer}>
              <Icon name="information" size={20} color={theme.colors.primary} />
              <Text style={[styles.infoText, {color: theme.colors.onSurfaceVariant}]}>
                You can update your profile anytime from the settings menu. This information helps us provide personalized farming advice and recommendations.
              </Text>
            </View>
          </Card.Content>
        </Card>
      </ScrollView>
    </View>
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
  profileCard: {
    margin: 20,
    elevation: 4,
    borderRadius: 16,
  },
  profileTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  profileSubtitle: {
    textAlign: 'center',
    marginBottom: 24,
  },
  profilePictureSection: {
    alignItems: 'center',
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
  sectionDescription: {
    fontSize: 14,
    marginBottom: 16,
    fontStyle: 'italic',
  },
  profilePictureContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: '#E0E0E0',
  },
  profilePicture: {
    width: '100%',
    height: '100%',
  },
  profilePicturePlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profilePictureText: {
    fontSize: 12,
    marginTop: 8,
    fontWeight: '500',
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
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  chip: {
    margin: 4,
    backgroundColor: '#F0F0F0',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  skipButton: {
    flex: 1,
    marginRight: 8,
    borderRadius: 8,
    borderWidth: 2,
  },
  completeButton: {
    flex: 2,
    marginLeft: 8,
    borderRadius: 8,
  },
  completeButtonContent: {
    height: 48,
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    marginLeft: 12,
  },
});

export default ProfileSetupScreen;
