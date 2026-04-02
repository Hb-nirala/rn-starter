import { useDispatch, useSelector } from 'react-redux';
import { useState } from 'react';
import { Alert } from 'react-native';
import { useStripe } from '@stripe/stripe-react-native';
import { Address } from '../../type/AddressTypes';
import useOrderViewModel from '../cart/orders/OrderViewModel';
import { Timestamp } from '@firebase/firestore';
import { OrderDetails } from '../../type/OrderTypes';

export default function usePaymentViewModel(
  amount: number,
  shippingAddress: Address,
) {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const { initPaymentSheet, presentPaymentSheet } = useStripe();

  const { addOrderDetailsToFirebase } = useOrderViewModel();

  const itemInCart = useSelector((state: any) => state.cart.cartItems);
  const userData = useSelector((state: any) => state.auth.user);

  const fetchPaymentSheetParams = async (amount: number) => {
    try {
      setLoading(true);
      const response = await fetch('http://192.168.50.77:5000/payment-sheet', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ amount: Math.round(amount * 100) }), // Convert to cents
      });

      const { paymentIntent, ephemeralKey, customer } = await response.json();

      return {
        paymentIntent,
        ephemeralKey,
        customer,
      };
    } catch (error) {
      console.error('Error:', error);
      Alert.alert('Error', 'Failed to initialize payment');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = async () => {
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      Alert.alert(
        'Invalid Amount',
        'Please enter a valid amount greater than 0',
      );
      return;
    }

    try {
      const { paymentIntent, ephemeralKey, customer } =
        await fetchPaymentSheetParams(Number(amount));

      const { error } = await initPaymentSheet({
        merchantDisplayName: 'Your Company',
        customerId: customer,
        customerEphemeralKeySecret: ephemeralKey,
        paymentIntentClientSecret: paymentIntent,
        allowsDelayedPaymentMethods: true,
        defaultBillingDetails: {
          name: 'Customer Name', // Make this dynamic
        },
      });

      if (error) {
        console.error('Error initializing payment sheet:', error);
        Alert.alert('Error', error.message || 'Failed to initialize payment');
        return;
      }

      const { error: presentError } = await presentPaymentSheet();

      if (presentError) {
        console.error('Payment error:', presentError);
        Alert.alert('Payment Failed', presentError.message);
      } else {
        Alert.alert('Success', 'Your payment was successful!');
        // setAmount('');
      }
    } catch (error) {
      console.error('Payment process error:', error);
      Alert.alert('Error', 'An error occurred during payment processing');
    }

    setShowSuccess(true);

    const orderDetails: OrderDetails = {
      items: itemInCart,
      totalAmount: amount,
      userId: userData?.uid || '',
      orderNumber: `ORD-${new Date().getTime()}`,
      date: new Date().toISOString(),
      status: 'Processing' as const,
      shippingAddress: shippingAddress || {},
      paymentMethod: 'Online' as const,
      paymentStatus: 'Paid' as const,
      discount: 0,
      tax: 0,
      subtotal: 0,
      shipping: 0,
      createdAt: Timestamp.now(),
      trackingNumber: '',
      estimatedDelivery: '',
    };
    addOrderDetailsToFirebase(orderDetails);
  };

  return {
    fetchPaymentSheetParams,
    loading,
    showSuccess,
    handlePayment,
    setShowSuccess,
  };
}
