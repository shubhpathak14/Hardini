import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, FlatList} from 'react-native';
import {useTheme} from '../../contexts/ThemeContext';
import {useLanguage} from '../../contexts/LanguageContext';
import {useNavigation} from '@react-navigation/native';
import {Searchbar, Card, Title, Paragraph, Button} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';

const LanguageSelectionScreen = () => {
  const {theme} = useTheme();
  const {t, changeLanguage, currentLanguage} = useLanguage();
  const navigation = useNavigation();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredLanguages, setFilteredLanguages] = useState([]);
  const [selectedLanguage, setSelectedLanguage] = useState(currentLanguage);

  const languages = [
    {
      code: 'en',
      name: 'English',
      nativeName: 'English',
      flag: '🇺🇸',
      description: 'International language'
    },
    {
      code: 'hi',
      name: 'Hindi',
      nativeName: 'हिंदी',
      flag: '🇮🇳',
      description: 'राष्ट्रीय भाषा'
    },
    {
      code: 'mr',
      name: 'Marathi',
      nativeName: 'मराठी',
      flag: '🇮🇳',
      description: 'महाराष्ट्राची भाषा'
    },
    {
      code: 'pa',
      name: 'Punjabi',
      nativeName: 'ਪੰਜਾਬੀ',
      flag: '🇮🇳',
      description: 'ਪੰਜਾਬ ਦੀ ਭਾਸ਼ਾ'
    },
    {
      code: 'bn',
      name: 'Bengali',
      nativeName: 'বাংলা',
      flag: '🇮🇳',
      description: 'পশ্চিমবঙ্গের ভাষা'
    },
    {
      code: 'te',
      name: 'Telugu',
      nativeName: 'తెలుగు',
      flag: '🇮🇳',
      description: 'ఆంధ్రప్రదేశ్ భాష'
    },
    {
      code: 'ta',
      name: 'Tamil',
      nativeName: 'தமிழ்',
      flag: '🇮🇳',
      description: 'தமிழ்நாடு மொழி'
    },
    {
      code: 'gu',
      name: 'Gujarati',
      nativeName: 'ગુજરાતી',
      flag: '🇮🇳',
      description: 'ગુજરાતની ભાષા'
    },
    {
      code: 'kn',
      name: 'Kannada',
      nativeName: 'ಕನ್ನಡ',
      flag: '🇮🇳',
      description: 'ಕರ್ನಾಟಕದ ಭಾಷೆ'
    },
    {
      code: 'ml',
      name: 'Malayalam',
      nativeName: 'മലയാളം',
      flag: '🇮🇳',
      description: 'കേരളത്തിന്റെ ഭാഷ'
    },
    {
      code: 'or',
      name: 'Odia',
      nativeName: 'ଓଡ଼ିଆ',
      flag: '🇮🇳',
      description: 'ଓଡ଼ିଶାର ଭାଷା'
    },
    {
      code: 'as',
      name: 'Assamese',
      nativeName: 'অসমীয়া',
      flag: '🇮🇳',
      description: 'অসমৰ ভাষা'
    }
  ];

  useEffect(() => {
    filterLanguages();
  }, [searchQuery]);

  const filterLanguages = () => {
    if (!searchQuery.trim()) {
      setFilteredLanguages(languages);
    } else {
      const filtered = languages.filter(lang => 
        lang.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lang.nativeName.includes(searchQuery) ||
        lang.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredLanguages(filtered);
    }
  };

  const handleLanguageSelect = (languageCode) => {
    setSelectedLanguage(languageCode);
  };

  const handleContinue = async () => {
    try {
      await changeLanguage(selectedLanguage);
      navigation.navigate('Login');
    } catch (error) {
      console.error('Failed to change language:', error);
    }
  };

  const renderLanguageItem = ({item}) => (
    <TouchableOpacity
      style={[
        styles.languageCard,
        selectedLanguage === item.code && {borderColor: theme.colors.primary, borderWidth: 2}
      ]}
      onPress={() => handleLanguageSelect(item.code)}
    >
      <View style={styles.languageHeader}>
        <Text style={styles.languageFlag}>{item.flag}</Text>
        <View style={styles.languageInfo}>
          <Text style={[styles.languageName, {color: theme.colors.onSurface}]}>
            {item.name}
          </Text>
          <Text style={[styles.languageNativeName, {color: theme.colors.primary}]}>
            {item.nativeName}
          </Text>
        </View>
        {selectedLanguage === item.code && (
          <Icon name="check-circle" size={24} color={theme.colors.primary} />
        )}
      </View>
      <Text style={[styles.languageDescription, {color: theme.colors.onSurfaceVariant}]}>
        {item.description}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <LinearGradient 
        colors={[theme.colors.primary, theme.colors.primaryVariant]} 
        style={styles.header}
      >
        <Icon name="translate" size={80} color="white" />
        <Title style={[styles.appTitle, {color: theme.colors.onPrimary}]}>
          Choose Your Language
        </Title>
        <Paragraph style={[styles.appSubtitle, {color: theme.colors.onPrimary}]}>
          Select your preferred language for the best experience
        </Paragraph>
      </LinearGradient>

      <View style={styles.content}>
        <Card style={[styles.searchCard, {backgroundColor: theme.colors.surface}]}>
          <Card.Content>
            <Title style={[styles.searchTitle, {color: theme.colors.onSurface}]}>
              Language Selection
            </Title>
            <Paragraph style={[styles.searchSubtitle, {color: theme.colors.onSurfaceVariant}]}>
              Find and select your preferred language from the list below
            </Paragraph>

            <Searchbar
              placeholder="Search languages..."
              onChangeText={setSearchQuery}
              value={searchQuery}
              style={styles.searchBar}
              iconColor={theme.colors.primary}
              inputStyle={{color: theme.colors.onSurface}}
            />
          </Card.Content>
        </Card>

        <View style={styles.languagesContainer}>
          <FlatList
            data={filteredLanguages}
            renderItem={renderLanguageItem}
            keyExtractor={(item) => item.code}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.languagesList}
            numColumns={1}
          />
        </View>

        <View style={styles.footer}>
          <Button
            mode="contained"
            onPress={handleContinue}
            disabled={!selectedLanguage}
            style={[styles.continueButton, {backgroundColor: theme.colors.primary}]}
            contentStyle={styles.continueButtonContent}
          >
            Continue with {languages.find(lang => lang.code === selectedLanguage)?.name || 'Language'}
          </Button>
          
          <Text style={[styles.footerText, {color: theme.colors.onSurfaceVariant}]}>
            You can change your language preference anytime from the settings menu
          </Text>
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
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
  appTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 8,
    textAlign: 'center',
  },
  appSubtitle: {
    fontSize: 16,
    textAlign: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  searchCard: {
    marginTop: -30,
    elevation: 4,
    borderRadius: 16,
    marginBottom: 20,
  },
  searchTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  searchSubtitle: {
    marginBottom: 16,
  },
  searchBar: {
    elevation: 2,
    borderRadius: 8,
  },
  languagesContainer: {
    flex: 1,
  },
  languagesList: {
    paddingBottom: 20,
  },
  languageCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  languageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  languageFlag: {
    fontSize: 32,
    marginRight: 16,
  },
  languageInfo: {
    flex: 1,
  },
  languageName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  languageNativeName: {
    fontSize: 16,
    fontWeight: '500',
  },
  languageDescription: {
    fontSize: 14,
    fontStyle: 'italic',
    marginLeft: 48,
  },
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  continueButton: {
    borderRadius: 8,
    marginBottom: 16,
    minWidth: 200,
  },
  continueButtonContent: {
    height: 48,
  },
  footerText: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
  },
});

export default LanguageSelectionScreen;
