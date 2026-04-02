import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import ProductListing from '../screens/cart/productListing/ProductListing';
import ProductDetails from '../screens/cart/productDetails/ProductDetails';
import PaymentScreen from '../screens/paymentScreen/PaymentScreen';
import AddressView from '../screens/cart/address/AddressView';
import OrderListing from '../screens/cart/orders/OrderListing';
import OrderDetailsView from '../screens/cart/orders/OrderDetailsView';
import CheckoutView from '../screens/cart/checkout/CheckoutView';

export const Stack = createNativeStackNavigator<CartNavigatorStackParamList>();

export type CartNavigatorStackParamList = {
  ProductListing: undefined;
  ProductDetails: { product: any };
  AddressScreen: { amount: number };
  PaymentScreen: { amount: number; shippingAddress?: any;  };
  Checkout: undefined;
};

const CartNavigator: React.FC = (): React.JSX.Element => {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="ProductListing"
    >
      <Stack.Screen name="ProductListing" component={ProductListing} />
      <Stack.Screen name="ProductDetails" component={ProductDetails} />
      <Stack.Screen name="Checkout" component={CheckoutView} />
      <Stack.Screen name="AddressScreen" component={AddressView} />
      <Stack.Screen name="PaymentScreen" component={PaymentScreen} />
    </Stack.Navigator>
  );
};

export default CartNavigator;
