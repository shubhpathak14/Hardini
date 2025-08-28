import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {useTheme} from '../../contexts/ThemeContext';
import {useLanguage} from '../../contexts/LanguageContext';

const SupportScreen = () => {
  const {theme} = useTheme();
  const {t} = useLanguage();

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <Text style={[styles.title, {color: theme.colors.onSurface}]}>
        🆘 {t('support')}
      </Text>
      <Text style={[styles.subtitle, {color: theme.colors.onSurfaceVariant}]}>
        Customer Support & Help Coming Soon
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.8,
  },
});

export default SupportScreen;
