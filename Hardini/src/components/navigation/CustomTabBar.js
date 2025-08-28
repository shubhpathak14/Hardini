import React from 'react';
import {View, TouchableOpacity, Text, StyleSheet} from 'react-native';
import {useTheme} from '../../contexts/ThemeContext';
import {useLanguage} from '../../contexts/LanguageContext';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const CustomTabBar = ({state, descriptors, navigation}) => {
  const {theme} = useTheme();
  const {t} = useLanguage();

  const getIconName = (routeName) => {
    switch (routeName) {
      case 'Home':
        return 'home';
      case 'Advisory':
        return 'leaf';
      case 'Schemes':
        return 'government';
      case 'Marketplace':
        return 'shopping';
      case 'Reels':
        return 'video';
      default:
        return 'circle';
    }
  };

  const getTabLabel = (routeName) => {
    switch (routeName) {
      case 'Home':
        return t('home');
      case 'Advisory':
        return t('advisory');
      case 'Schemes':
        return t('schemes');
      case 'Marketplace':
        return t('marketplace');
      case 'Reels':
        return t('reels');
      default:
        return routeName;
    }
  };

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.surface}]}>
      {state.routes.map((route, index) => {
        const {options} = descriptors[route.key];
        const label = getTabLabel(route.name);
        const iconName = getIconName(route.name);

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? {selected: true} : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={styles.tab}>
            <View style={styles.tabContent}>
              <Icon
                name={iconName}
                size={24}
                color={
                  isFocused
                    ? theme.colors.primary
                    : theme.colors.onSurfaceVariant
                }
              />
              <Text
                style={[
                  styles.tabLabel,
                  {
                    color: isFocused
                      ? theme.colors.primary
                      : theme.colors.onSurfaceVariant,
                  },
                ]}>
                {label}
              </Text>
              {isFocused && (
                <View
                  style={[
                    styles.activeIndicator,
                    {backgroundColor: theme.colors.primary},
                  ]}
                />
              )}
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingBottom: 20,
    paddingTop: 10,
    paddingHorizontal: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.1)',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  tabContent: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 4,
    textAlign: 'center',
  },
  activeIndicator: {
    position: 'absolute',
    bottom: -10,
    width: 4,
    height: 4,
    borderRadius: 2,
  },
});

export default CustomTabBar;
