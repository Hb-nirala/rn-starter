import React, { JSX } from 'react';
import { StyleSheet, View } from 'react-native';
import { palette } from '../../shared/theme';
import AppText from '../../components/common/appText/AppText';
import { useRoute } from '@react-navigation/native';
import { RouteProp } from '@react-navigation/native';
import { CartNavigatorStackParamList } from '../../navigators/CartNavigator';
import Button from '../../components/common/button/Button';
import Header from '../../components/common/header/Header';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import PaymentSuccessPopup from '../../components/paymentSuccessPopup/PaymentSuccessPopup';
import usePaymentViewModel from './PaymentViewModel';
import { ProfileNavigatorStackParamList } from '../../navigators/ProfileNavigator';

type PaymentNavigationProps = {
  navigation: NativeStackNavigationProp<
    CartNavigatorStackParamList & ProfileNavigatorStackParamList,
    'PaymentScreen'
  >;
  route: RouteProp<
    CartNavigatorStackParamList & ProfileNavigatorStackParamList,
    'PaymentScreen'
  >;
};

const PaymentScreen: React.FC<PaymentNavigationProps> = (
  props,
): JSX.Element => {
  const route =
    useRoute<
      RouteProp<
        CartNavigatorStackParamList & ProfileNavigatorStackParamList,
        'PaymentScreen'
      >
    >();
  const { amount, shippingAddress } = route.params;
  const { loading, showSuccess, handlePayment, setShowSuccess } =
    usePaymentViewModel(amount, shippingAddress);

  console.log('shippingAddress', shippingAddress);

  return (
    <View style={styles.container}>
      <Header
        onBackPress={() => {
          props.navigation.goBack();
        }}
        title="Payment"
      />
      <View style={styles.scrollContainer}>
        <AppText style={styles.title}>Total Amount</AppText>

        <AppText style={styles.amountInput}>{`$${amount}`}</AppText>

        <Button
          title={loading ? 'Processing...' : `Pay $${amount || '0.00'}`}
          onPress={handlePayment}
          disabled={loading}
          buttonStyle={styles.button}
        />

        <AppText style={styles.securityNote}>
          Your payment is secure and encrypted
        </AppText>
      </View>
      <PaymentSuccessPopup
        visible={showSuccess}
        onClose={() => setShowSuccess(false)}
        orderId="ORD123456"
        deliveryAddress={
          shippingAddress?.addressLine1 +
          ', ' +
          shippingAddress?.city +
          ', ' +
          shippingAddress?.state +
          ', ' +
          shippingAddress?.postalCode
        }
        estimatedDelivery="25 Nov 2023"
        onViewOrder={() => {
          props.navigation.navigate('ProfileHome', {
            screen: 'OrderListing',
          });
        }}
        onContinueShopping={() => {
          setShowSuccess(false);
          props.navigation.replace('ProductListing');
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.background,
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: palette.white,
    borderRadius: 12,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 24,
    color: palette.text,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'center',
    backgroundColor: 'red',
  },
  currencySymbol: {
    fontSize: 32,
    fontWeight: '600',
    color: palette.textMuted,
    marginRight: 8,
  },
  amountInput: {
    flex: 1,
    fontSize: 32,
    fontWeight: '600',
    color: palette.text,
    padding: 0,
    height: 50,
  },
  paymentMethods: {
    marginBottom: 32,
  },
  paymentMethodText: {
    fontSize: 16,
    fontWeight: '600',
    color: palette.text,
    marginBottom: 4,
  },
  paymentMethodNote: {
    fontSize: 14,
    color: palette.textMuted,
    marginBottom: 16,
  },
  button: {
    backgroundColor: palette.primaryGreen,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  buttonDisabled: {
    backgroundColor: palette.primary,
    opacity: 0.7,
  },
  buttonText: {
    color: palette.white,
    fontSize: 16,
    fontWeight: '600',
  },
  securityNote: {
    fontSize: 12,
    color: palette.textMuted,
    textAlign: 'center',
  },
});

export default React.memo(PaymentScreen);
