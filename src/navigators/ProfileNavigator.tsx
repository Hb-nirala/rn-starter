import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import SettingsView from '../screens/settings/SettingsView';
import ProfileView from '../screens/profile/ProfileView';
import OrderListing from '../screens/cart/orders/OrderListing';
import OrderDetailsView from '../screens/cart/orders/OrderDetailsView';
import SpeechesView from '../screens/speeches/SpeechesView';

export const Stack = createNativeStackNavigator();

export type ProfileNavigatorStackParamList = {
  ProfileHome: { screen?: keyof ProfileNavigatorStackParamList } | undefined;
  OrderListing: undefined;
  OrderDetails: { orderId: string };
};

const ProfileNavigator: React.FC = (): React.JSX.Element => {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="ProfileHome"
    >
      <Stack.Screen name="ProfileHome" component={ProfileView} />
      <Stack.Screen name="OrderListing" component={OrderListing} />
      <Stack.Screen name="OrderDetails" component={OrderDetailsView} />
      <Stack.Screen name="Speeches" component={SpeechesView} />
    </Stack.Navigator>
  );
};

export default ProfileNavigator;
