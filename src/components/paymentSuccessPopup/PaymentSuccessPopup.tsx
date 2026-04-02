import React from 'react';
import { View, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import AppText from '../common/appText/AppText';
import Button from '../common/button/Button';

interface PaymentSuccessPopupProps {
  visible: boolean;
  onContinueShopping: () => void;
  orderId: string;
  deliveryAddress: string;
  estimatedDelivery: string;
  onViewOrder: () => void;
  onClose: () => void;
}

const PaymentSuccessPopup: React.FC<PaymentSuccessPopupProps> = ({
  visible,
  onContinueShopping,
  orderId,
  deliveryAddress,
  estimatedDelivery,
  onViewOrder,
  onClose,
}) => {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <AppText style={styles.closeIcon}>×</AppText>
            </TouchableOpacity>
          </View>

          <View style={styles.content}>
            <View style={styles.checkmarkContainer}>
              <View style={styles.checkmarkCircle}>
                <AppText style={styles.checkmark}>✓</AppText>
              </View>
            </View>

            <AppText style={styles.title}>Order Placed Successfully!</AppText>
            <AppText style={styles.orderId}>Order ID: {orderId}</AppText>

            <View style={styles.deliveryInfo}>
              <AppText style={styles.deliveryTitle}>Delivery at</AppText>
              <AppText style={styles.deliveryAddress}>
                {deliveryAddress}
              </AppText>
              <AppText style={styles.estimatedDelivery}>
                Estimated delivery by {estimatedDelivery}
              </AppText>
            </View>

            <View style={styles.buttonsContainer}>
              <Button
                title="View Order"
                onPress={onViewOrder}
                buttonStyle={[styles.button, styles.viewOrderButton]}
                buttonTextStyle={styles.viewOrderButtonText}
              />
              <Button
                title="Continue Shopping"
                onPress={onContinueShopping}
                buttonStyle={[styles.button, styles.continueButton]}
                buttonTextStyle={styles.continueButtonText}
              />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  container: {
    backgroundColor: 'white',
    borderRadius: 16,
    width: '100%',
    maxWidth: 400,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: 16,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeIcon: {
    fontSize: 24,
    color: '#666',
    lineHeight: 28,
  },
  content: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    alignItems: 'center',
  },
  checkmarkContainer: {
    marginBottom: 16,
  },
  checkmarkCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmark: {
    fontSize: 40,
    color: '#4CAF50',
    lineHeight: 60,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  orderId: {
    color: '#666',
    marginBottom: 24,
    textAlign: 'center',
  },
  deliveryInfo: {
    backgroundColor: '#F9F9F9',
    borderRadius: 8,
    padding: 16,
    width: '100%',
    marginBottom: 24,
  },
  deliveryTitle: {
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  deliveryAddress: {
    color: '#666',
    marginBottom: 8,
    lineHeight: 20,
  },
  estimatedDelivery: {
    color: '#4CAF50',
    fontWeight: '500',
  },
  buttonsContainer: {
    width: '100%',
  },
  button: {
    width: '100%',
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  viewOrderButton: {
    backgroundColor: '#4CAF50',
  },
  continueButton: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#4CAF50',
  },
  viewOrderButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  continueButtonText: {
    color: '#4CAF50',
    fontWeight: '600',
  },
});

export default PaymentSuccessPopup;
