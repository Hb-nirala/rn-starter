import React from 'react';
import { View, TouchableOpacity, StyleSheet, Linking } from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { palette } from '../shared/theme';
import AppText from '../components/common/appText/AppText';
import { appStrings } from '../utils/constants/globalConstants';
import FacebookIcon from 'react-native-vector-icons/FontAwesome';
import Icon from 'react-native-vector-icons/Ionicons';
import Xicon from 'react-native-vector-icons/FontAwesome6';

export default function CustomDrawer(props: any) {
  const { state, navigation } = props;
  const menuItems = [
    { label: 'Home', type: 'tab', tab: 'Home' },
    { label: 'About', type: 'tab', tab: 'About' },
    { label: 'Initiatives', type: 'tab', tab: 'Initiatives' },
    { label: 'Speeches', type: 'screen', screen: 'speeches' },
    { label: 'Multimedia', type: 'screen', screen: 'multimedia' },
    { label: 'Volunteer', type: 'screen', screen: 'volunteer' },
    { label: 'Contact', type: 'screen', screen: 'contact' },
    { label: 'Privacy policy', type: 'screen', screen: 'privacy' },
  ];

  const handleMenuPress = (item: {
    label: string;
    type: string;
    tab?: string;
    screen?: string;
  }) => {
    if (item.type === 'tab') {
      navigation.navigate('HomeTabs', { screen: item.tab });
    } else {
      navigation.navigate(item.screen);
    }
    navigation.closeDrawer();
  };

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={{ flex: 1, backgroundColor: palette.primaryGreen }}
    >
      <View style={styles.header}>
        <AppText style={styles.name}>{appStrings.username}</AppText>
        <AppText style={styles.email}>{appStrings.userPosition}</AppText>
      </View>
      <View style={styles.menuContainer}>
        {menuItems.map((item, index) => {
          const drawerRoute = state.routes[state.index];
          const activeTab =
            drawerRoute.name === 'HomeTabs'
              ? drawerRoute.state?.routes[drawerRoute.state.index]?.name
              : drawerRoute.name;
          const isActive =
            (item.type === 'tab' && activeTab === item.tab) ||
            (item.type === 'screen' && activeTab === item.screen);

          return (
            <MenuItem
              active={isActive}
              key={index}
              label={item.label}
              onPress={() => handleMenuPress(item)}
            />
          );
        })}
      </View>
      <View style={styles.dividerStyle} />
      <View style={styles.socialIconsStyle}>
        <FacebookIcon
          name="facebook-f"
          size={14}
          color={palette.white}
          onPress={() => {
            Linking.openURL('https://www.facebook.com/cabdiraxmaancirro');
          }}
          style={styles.iconStyle}
        />
        <Xicon
          name="x-twitter"
          size={14}
          color={palette.white}
          onPress={() => {
            Linking.openURL('https://x.com/Abdirahmanirro?s=20');
          }}
          style={styles.iconStyle}
        />
        <Icon
          name="logo-tiktok"
          size={14}
          color={palette.white}
          onPress={() => console.log('TikTok pressed')}
          style={styles.iconStyle}
        />
      </View>
    </DrawerContentScrollView>
  );
}

const MenuItem = ({ label, active, onPress }: any) => {
  return (
    <TouchableOpacity
      style={[styles.menuItem, active && styles.activeBackground]}
      onPress={onPress}
    >
      <AppText style={[styles.menuText, active && styles.activeText]}>
        {label}
      </AppText>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 15,
  },
  name: {
    fontSize: 18,
    color: palette.white,
    fontWeight: 'bold',
  },
  email: {
    color: '#b2b4b6',
    fontSize: 14,
  },
  menuContainer: {
    paddingVertical: 20,
    backgroundColor: palette.primaryGreen,
  },
  menuItem: {
    paddingVertical: 10,
    flexDirection: 'row',
  },
  menuText: {
    fontSize: 16,
    marginLeft: 15,
    color: palette.white,
    fontWeight: '300',
  },
  activeText: {
    fontWeight: '600',
  },
  activeBackground: {
    backgroundColor: '#005625',
    borderRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  dividerStyle: {
    backgroundColor: '#005625',
    height: 1.5,
  },
  socialIconsStyle: {
    flexDirection: 'row',
    columnGap: 10,
    paddingVertical: 10,
  },
  iconStyle: {
    padding: 10,
  },
});
