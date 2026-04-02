import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Entypo';
import Icon2 from 'react-native-vector-icons/Foundation';
import ProfileIcon from 'react-native-vector-icons/FontAwesome';
import { palette } from '../shared/theme';
import HomeView from '../screens/home/HomeView';
import AboutView from '../screens/about/AboutView';
import InitiativesView from '../screens/initiatives/InitiativesView';
import ProfileView from '../screens/profile/ProfileView';
import ProfileNavigator, {
  ProfileNavigatorStackParamList,
} from './ProfileNavigator';
import CartNavigator from './CartNavigator';
import { NavigatorScreenParams } from '@react-navigation/native';

const Tab = createBottomTabNavigator();

export type RootTabParamList = {
  Home: undefined;
  About: undefined;
  Initiatives: undefined;
  Profile: NavigatorScreenParams<ProfileNavigatorStackParamList>;
};

export default function BottomNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: palette.primaryGreen,
        tabBarInactiveTintColor: palette.textMuted,
      }}
    >
      <Tab.Screen
        name="Home"
        component={CartNavigator}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ focused }) => (
            <Icon
              name="home"
              size={24}
              color={focused ? palette.primaryGreen : palette.textMuted}
            />
          ),
        }}
      />

      <Tab.Screen
        name="About"
        component={AboutView}
        options={{
          tabBarLabel: 'About',
          tabBarIcon: ({ focused }) => (
            <Icon
              name="info-with-circle"
              size={24}
              color={focused ? palette.primaryGreen : palette.textMuted}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Initiatives"
        component={InitiativesView}
        options={{
          tabBarLabel: 'Initiatives',
          tabBarIcon: ({ focused }) => (
            <Icon2
              name="lightbulb"
              size={24}
              color={focused ? palette.primaryGreen : palette.textMuted}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileNavigator}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ focused }) => (
            <ProfileIcon
              name="user-circle-o"
              size={24}
              color={focused ? palette.primaryGreen : palette.textMuted}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
