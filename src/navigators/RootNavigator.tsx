import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import SplashView from '../screens/splash/SplashView';
import DrawerNavigator from './DrawerNavigator';
import BottomNavigator from './BottomNavigator';
import AuthNavigator from './AuthNavigator';

export const Stack = createNativeStackNavigator();

const RootNavigator: React.FC = (): React.JSX.Element => {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="Splash"
    >
      <Stack.Screen name="Splash" component={SplashView} />
      {/* <Stack.Screen name="Drawer" component={DrawerNavigator} /> */}
      <Stack.Screen name="MainTabs" component={BottomNavigator} />
      <Stack.Screen name="Auth" component={AuthNavigator} />
    </Stack.Navigator>
  );
};

export default RootNavigator;
