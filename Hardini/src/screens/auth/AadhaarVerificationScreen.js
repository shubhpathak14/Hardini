import React, {useState, useRef} from 'react';
import {View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Dimensions, Image} from 'react-native';
import {useTheme} from '../../contexts/ThemeContext';
import {useLanguage} from '../../contexts/LanguageContext';
import {useAuth} from '../../contexts/AuthContext';
import {useNavigation, useRoute} from '@react-navigation/native';
import {TextInput, Button, Card, Title, Paragraph, HelperText, RadioButton} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import {Camera} from 'react-native-camera';

const AadhaarVerificationScreen = () => {
  const {theme} = useTheme();
  const {t} = useLanguage();
  const {verifyAadhaar} = useAuth();
  const navigation = useNavigation();
  const route = useRoute();
  
  const [verificationMethod, setVerificationMethod] = useState('manual');
  const [aadhaarNumber, setAadhaarNumber] = useState(route.params?.aadhaarNumber || '');
  const [fullName, setFullName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [capturedImage, setCapturedImage] = useState(null);
  const [showCamera, setShowCamera] = useState(false);
  
  const cameraRef = useRef(null);

  const validateForm = () => {
    const newErrors = {};
    
    if (!aadhaarNumber.trim()) {
      newErrors.aadhaarNumber = 'Aadhaar number is required';
    } else if (aadhaarNumber.length !== 12) {
      newErrors.aadhaarNumber = 'Aadhaar number must be 12 digits';
    }
    
    if (!fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    
    if (!dateOfBirth.trim()) {
      newErrors.dateOfBirth = 'Date of birth is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleVerifyAadhaar = async () => {
    if (!validateForm()) return;
    
    setIsLoading(true);
    try {
      const verificationData = {
        aadhaarNumber,
        fullName,
        dateOfBirth,
        method: verificationMethod
      };
      
      const success = await verifyAadhaar(verificationData);
      if (success) {
        Alert.alert(
          'Verification Successful', 
          'Your Aadhaar has been verified successfully!',
          [
            {
              text: 'Continue',
              onPress: () => navigation.navigate('ProfileSetup')
            }
          ]
        );
      } else {
        Alert.alert('Verification Failed', 'Aadhaar verification failed. Please check your details and try again.');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong during verification. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCameraCapture = async () => {
    if (cameraRef.current) {
      try {
        const options = {
          quality: 0.8,
          base64: true,
          skipProcessing: true,
        };
        
        const data = await cameraRef.current.takePictureAsync(options);
        setCapturedImage(data.uri);
        setShowCamera(false);
        
        // Here you would typically send the image to OCR service
        // For now, we'll simulate OCR processing
        Alert.alert('Image Captured', 'Processing Aadhaar card image...');
        
      } catch (error) {
        Alert.alert('Error', 'Failed to capture image. Please try again.');
      }
    }
  };

  const handleManualVerification = () => {
    setVerificationMethod('manual');
    setCapturedImage(null);
  };

  const handleCameraVerification = () => {
    setVerificationMethod('camera');
    setShowCamera(true);
  };

  const handleBack = () => {
    navigation.goBack();
  };

  if (showCamera) {
    return (
      <View style={styles.cameraContainer}>
        <Camera
          ref={cameraRef}
          style={styles.camera}
          type={Camera.Constants.Type.back}
          flashMode={Camera.Constants.FlashMode.off}
        >
          <View style={styles.cameraOverlay}>
            <View style={styles.cameraHeader}>
              <TouchableOpacity onPress={() => setShowCamera(false)} style={styles.closeButton}>
                <Icon name="close" size={30} color="white" />
              </TouchableOpacity>
              <Text style={styles.cameraTitle}>Capture Aadhaar Card</Text>
            </View>
            
            <View style={styles.cameraFrame}>
              <View style={styles.cornerTL} />
              <View style={styles.cornerTR} />
              <View style={styles.cornerBL} />
              <View style={styles.cornerBR} />
            </View>
            
            <View style={styles.cameraFooter}>
              <Text style={styles.cameraInstructions}>
                Position your Aadhaar card within the frame
              </Text>
              <TouchableOpacity onPress={handleCameraCapture} style={styles.captureButton}>
                <Icon name="camera" size={40} color="white" />
              </TouchableOpacity>
            </View>
          </View>
        </Camera>
      </View>
    );
  }

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <LinearGradient 
          colors={[theme.colors.primary, theme.colors.primaryVariant]} 
          style={styles.header}
        >
          <Icon name="card-account-details" size={80} color="white" />
          <Title style={[styles.appTitle, {color: theme.colors.onPrimary}]}>
            Aadhaar Verification
          </Title>
          <Paragraph style={[styles.appSubtitle, {color: theme.colors.onPrimary}]}>
            Verify your identity to complete registration
          </Paragraph>
        </LinearGradient>

        <Card style={[styles.verificationCard, {backgroundColor: theme.colors.surface}]}>
          <Card.Content>
            <Title style={[styles.verificationTitle, {color: theme.colors.onSurface}]}>
              Choose Verification Method
            </Title>
            <Paragraph style={[styles.verificationSubtitle, {color: theme.colors.onSurfaceVariant}]}>
              Select how you'd like to verify your Aadhaar
            </Paragraph>

            {/* Verification Method Selection */}
            <View style={styles.methodSelection}>
              <TouchableOpacity 
                style={[
                  styles.methodOption, 
                  verificationMethod === 'manual' && {borderColor: theme.colors.primary}
                ]}
                onPress={handleManualVerification}
              >
                <Icon 
                  name="pencil" 
                  size={40} 
                  color={verificationMethod === 'manual' ? theme.colors.primary : theme.colors.onSurfaceVariant} 
                />
                <Text style={[
                  styles.methodText, 
                  {color: verificationMethod === 'manual' ? theme.colors.primary : theme.colors.onSurfaceVariant}
                ]}>
                  Manual Entry
                </Text>
                <Text style={styles.methodDescription}>
                  Enter details manually
                </Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[
                  styles.methodOption, 
                  verificationMethod === 'camera' && {borderColor: theme.colors.primary}
                ]}
                onPress={handleCameraVerification}
              >
                <Icon 
                  name="camera" 
                  size={40} 
                  color={verificationMethod === 'camera' ? theme.colors.primary : theme.colors.onSurfaceVariant} 
                />
                <Text style={[
                  styles.methodText, 
                  {color: verificationMethod === 'camera' ? theme.colors.primary : theme.colors.onSurfaceVariant}
                ]}>
                  Camera Scan
                </Text>
                <Text style={styles.methodDescription}>
                  Scan Aadhaar card
                </Text>
              </TouchableOpacity>
            </View>

            {/* Captured Image Display */}
            {capturedImage && (
              <View style={styles.imageContainer}>
                <Text style={[styles.imageLabel, {color: theme.colors.onSurface}]}>
                  Captured Aadhaar Card
                </Text>
                <Image source={{uri: capturedImage}} style={styles.capturedImage} />
                <TouchableOpacity 
                  onPress={() => setCapturedImage(null)} 
                  style={styles.removeImageButton}
                >
                  <Icon name="close-circle" size={24} color={theme.colors.error} />
                  <Text style={[styles.removeImageText, {color: theme.colors.error}]}>
                    Remove Image
                  </Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Manual Verification Form */}
            {verificationMethod === 'manual' && (
              <View style={styles.formContainer}>
                <Text style={[styles.formTitle, {color: theme.colors.onSurface}]}>
                  Enter Aadhaar Details
                </Text>
                
                <View style={styles.inputContainer}>
                  <Text style={[styles.inputLabel, {color: theme.colors.onSurface}]}>
                    Aadhaar Number
                  </Text>
                  <TextInput
                    mode="outlined"
                    value={aadhaarNumber}
                    onChangeText={(text) => setAadhaarNumber(text.replace(/\D/g, ''))}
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

                <View style={styles.inputContainer}>
                  <Text style={[styles.inputLabel, {color: theme.colors.onSurface}]}>
                    Full Name (as per Aadhaar)
                  </Text>
                  <TextInput
                    mode="outlined"
                    value={fullName}
                    onChangeText={setFullName}
                    placeholder="Enter your full name"
                    style={styles.textInput}
                    outlineColor={errors.fullName ? theme.colors.error : theme.colors.outline}
                    activeOutlineColor={theme.colors.primary}
                    textColor={theme.colors.onSurface}
                  />
                  {errors.fullName && (
                    <HelperText type="error" visible={errors.fullName}>
                      {errors.fullName}
                    </HelperText>
                  )}
                </View>

                <View style={styles.inputContainer}>
                  <Text style={[styles.inputLabel, {color: theme.colors.onSurface}]}>
                    Date of Birth (as per Aadhaar)
                  </Text>
                  <TextInput
                    mode="outlined"
                    value={dateOfBirth}
                    onChangeText={setDateOfBirth}
                    placeholder="DD/MM/YYYY"
                    style={styles.textInput}
                    outlineColor={errors.dateOfBirth ? theme.colors.error : theme.colors.outline}
                    activeOutlineColor={theme.colors.primary}
                    textColor={theme.colors.onSurface}
                  />
                  {errors.dateOfBirth && (
                    <HelperText type="error" visible={errors.dateOfBirth}>
                      {errors.dateOfBirth}
                    </HelperText>
                  )}
                </View>
              </View>
            )}

            {/* Action Buttons */}
            <View style={styles.buttonContainer}>
              <Button
                mode="outlined"
                onPress={handleBack}
                style={[styles.backButton, {borderColor: theme.colors.outline}]}
                textColor={theme.colors.onSurface}
              >
                Back
              </Button>
              
              <Button
                mode="contained"
                onPress={handleVerifyAadhaar}
                loading={isLoading}
                disabled={isLoading}
                style={[styles.verifyButton, {backgroundColor: theme.colors.primary}]}
                contentStyle={styles.verifyButtonContent}
              >
                Verify Aadhaar
              </Button>
            </View>

            {/* Information */}
            <View style={styles.infoContainer}>
              <Icon name="information" size={20} color={theme.colors.primary} />
              <Text style={[styles.infoText, {color: theme.colors.onSurfaceVariant}]}>
                Your Aadhaar details are encrypted and secure. We only verify your identity and do not store sensitive information.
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
  verificationCard: {
    margin: 20,
    elevation: 4,
    borderRadius: 16,
  },
  verificationTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  verificationSubtitle: {
    textAlign: 'center',
    marginBottom: 24,
  },
  methodSelection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  methodOption: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    marginHorizontal: 8,
    backgroundColor: '#FAFAFA',
  },
  methodText: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 12,
    marginBottom: 4,
  },
  methodDescription: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  imageLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  capturedImage: {
    width: 200,
    height: 120,
    borderRadius: 8,
    marginBottom: 12,
  },
  removeImageButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  removeImageText: {
    marginLeft: 8,
    fontSize: 14,
  },
  formContainer: {
    marginBottom: 24,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
    color: '#2E7D32',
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
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  backButton: {
    flex: 1,
    marginRight: 8,
    borderRadius: 8,
    borderWidth: 2,
  },
  verifyButton: {
    flex: 2,
    marginLeft: 8,
    borderRadius: 8,
  },
  verifyButtonContent: {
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
  cameraContainer: {
    flex: 1,
    backgroundColor: 'black',
  },
  camera: {
    flex: 1,
  },
  cameraOverlay: {
    flex: 1,
    justifyContent: 'space-between',
  },
  cameraHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  closeButton: {
    padding: 8,
  },
  cameraTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  cameraFrame: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cornerTL: {
    position: 'absolute',
    top: '30%',
    left: '20%',
    width: 30,
    height: 30,
    borderTopWidth: 3,
    borderLeftWidth: 3,
    borderColor: 'white',
  },
  cornerTR: {
    position: 'absolute',
    top: '30%',
    right: '20%',
    width: 30,
    height: 30,
    borderTopWidth: 3,
    borderRightWidth: 3,
    borderColor: 'white',
  },
  cornerBL: {
    position: 'absolute',
    bottom: '30%',
    left: '20%',
    width: 30,
    height: 30,
    borderBottomWidth: 3,
    borderLeftWidth: 3,
    borderColor: 'white',
  },
  cornerBR: {
    position: 'absolute',
    bottom: '30%',
    right: '20%',
    width: 30,
    height: 30,
    borderBottomWidth: 3,
    borderRightWidth: 3,
    borderColor: 'white',
  },
  cameraFooter: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  cameraInstructions: {
    color: 'white',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default AadhaarVerificationScreen;
