import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import AppText from '../../../components/common/appText/AppText';
import Header from '../../../components/common/header/Header';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { ProfileNavigatorStackParamList } from '../../../navigators/ProfileNavigator';
import { useSelector } from 'react-redux';

type OrderDetailsRouteProp = RouteProp<
  ProfileNavigatorStackParamList,
  'OrderDetails'
>;

interface OrderDetailsViewProps {
  navigation: NativeStackNavigationProp<
    ProfileNavigatorStackParamList,
    'OrderListing'
  >;
}

const OrderDetailsView: React.FC<OrderDetailsViewProps> = () => {
  const route = useRoute<OrderDetailsRouteProp>();
  const { orderId } = route.params;
  const navigation =
    useNavigation<NativeStackNavigationProp<ProfileNavigatorStackParamList>>();
  const orderDetails = useSelector((state: any) =>
    state.order.orders.find((o: any) => o.id === orderId),
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered':
        return '#4CAF50';
      case 'Shipped':
        return '#2196F3';
      case 'Processing':
        return '#FFC107';
      case 'Cancelled':
        return '#F44336';
      default:
        return '#9E9E9E';
    }
  };

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <View style={styles.container}>
      <Header title="Order Details" onBackPress={() => navigation.goBack()} />

      <ScrollView style={styles.scrollView}>
        {/* Order Status */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <AppText style={styles.sectionTitle}>Order Status</AppText>
            <View
              style={[
                styles.statusBadge,
                { backgroundColor: getStatusColor(orderDetails.status) },
              ]}
            >
              <AppText style={styles.statusText}>{orderDetails.status}</AppText>
            </View>
          </View>
          <View style={styles.timeline}>
            <View style={styles.timelineStep}>
              <View
                style={[styles.timelineDot, { backgroundColor: '#4CAF50' }]}
              />
              <AppText style={styles.timelineText}>Order Placed</AppText>
              <AppText style={styles.timelineDate}>
                {formatDate(orderDetails.date)}
              </AppText>
            </View>
            <View style={styles.timelineStep}>
              <View
                style={[
                  styles.timelineDot,
                  {
                    backgroundColor:
                      orderDetails.status !== 'Processing'
                        ? '#4CAF50'
                        : '#E0E0E0',
                  },
                ]}
              />
              <AppText style={styles.timelineText}>Processed</AppText>
              <AppText style={styles.timelineDate}>
                {orderDetails.status !== 'Processing'
                  ? formatDate(
                      new Date(
                        new Date(orderDetails.date).getTime() + 3600000,
                      ).toISOString(),
                    )
                  : 'In progress...'}
              </AppText>
            </View>
            <View style={styles.timelineStep}>
              <View
                style={[
                  styles.timelineDot,
                  {
                    backgroundColor:
                      orderDetails.status === 'Shipped' ||
                      orderDetails.status === 'Delivered'
                        ? '#4CAF50'
                        : '#E0E0E0',
                  },
                ]}
              />
              <AppText style={styles.timelineText}>Shipped</AppText>
              {orderDetails.status === 'Shipped' ||
              orderDetails.status === 'Delivered' ? (
                <>
                  <AppText style={styles.timelineDate}>
                    Shipped on {new Date().toLocaleDateString()}
                  </AppText>
                  {orderDetails.trackingNumber && (
                    <TouchableOpacity style={styles.trackingButton}>
                      <AppText style={styles.trackingText}>
                        Track Order #{orderDetails.trackingNumber}
                      </AppText>
                      <Icon name="open-in-new" size={16} color="#2196F3" />
                    </TouchableOpacity>
                  )}
                </>
              ) : (
                <AppText style={styles.timelineDate}>Not yet shipped</AppText>
              )}
            </View>
            <View style={styles.timelineStep}>
              <View
                style={[
                  styles.timelineDot,
                  {
                    backgroundColor:
                      orderDetails.status === 'Delivered'
                        ? '#4CAF50'
                        : '#E0E0E0',
                  },
                ]}
              />
              <AppText style={styles.timelineText}>Delivered</AppText>
              {orderDetails.status === 'Delivered' ? (
                <AppText style={styles.timelineDate}>
                  Delivered on{' '}
                  {new Date(
                    orderDetails.estimatedDelivery || '',
                  ).toLocaleDateString()}
                </AppText>
              ) : orderDetails.estimatedDelivery ? (
                <AppText style={styles.timelineDate}>
                  Estimated delivery by{' '}
                  {new Date(
                    orderDetails.estimatedDelivery,
                  ).toLocaleDateString()}
                </AppText>
              ) : (
                <AppText style={styles.timelineDate}>Not yet delivered</AppText>
              )}
            </View>
          </View>
        </View>

        {/* Delivery Address */}
        <View style={styles.section}>
          <AppText style={[styles.sectionTitle, { marginBottom: 12 }]}>
            Delivery Address
          </AppText>
          <View style={styles.addressCard}>
            <AppText style={styles.addressName}>
              {orderDetails.shippingAddress.fullName}
            </AppText>
            <AppText style={styles.addressText}>
              {orderDetails.shippingAddress.addressLine1}
            </AppText>
            <AppText style={styles.addressText}>
              {orderDetails.shippingAddress.addressLine2}
            </AppText>
            <AppText style={styles.addressText}>
              {orderDetails.shippingAddress.landmark}
            </AppText>
            <AppText style={styles.addressText}>
              {orderDetails.shippingAddress.city},{' '}
              {orderDetails.shippingAddress.state}{' '}
              {orderDetails.shippingAddress.postalCode}
            </AppText>
            <AppText style={styles.addressText}>
              {orderDetails.shippingAddress.country}
            </AppText>
            <AppText style={[styles.addressText, { marginTop: 8 }]}>
              Phone: {orderDetails.shippingAddress.phone}
            </AppText>
          </View>
        </View>

        {/* Order Items */}
        <View style={styles.section}>
          <AppText style={[styles.sectionTitle, { marginBottom: 12 }]}>
            Order Items
          </AppText>
          {orderDetails.items.map((item: any) => (
            <View key={item.id} style={styles.itemCard}>
              <Image source={{ uri: item.image }} style={styles.itemImage} />
              <View style={styles.itemDetails}>
                <AppText style={styles.itemName} numberOfLines={2}>
                  {item.name}
                </AppText>
                <View style={styles.itemMeta}>
                  {item.size && (
                    <AppText style={styles.itemMetaText}>
                      Size: {item.size}
                    </AppText>
                  )}
                  {item.color && (
                    <AppText style={styles.itemMetaText}>
                      Color: {item.color}
                    </AppText>
                  )}
                </View>
                <View style={styles.itemPriceRow}>
                  <AppText style={styles.itemPrice}>
                    ${item.price.toFixed(2)}
                  </AppText>
                  <AppText style={styles.itemQuantity}>
                    Qty: {item.quantity}
                  </AppText>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Order Summary */}
        <View style={styles.section}>
          <AppText style={[styles.sectionTitle, { marginBottom: 12 }]}>
            Order Summary
          </AppText>
          <View style={styles.summaryRow}>
            <AppText style={styles.summaryLabel}>Subtotal</AppText>
            <AppText style={styles.summaryValue}>
              ${orderDetails.subtotal.toFixed(2)}
            </AppText>
          </View>
          <View style={styles.summaryRow}>
            <AppText style={styles.summaryLabel}>Shipping</AppText>
            <AppText style={styles.summaryValue}>
              ${orderDetails.shipping.toFixed(2)}
            </AppText>
          </View>
          <View style={styles.summaryRow}>
            <AppText style={styles.summaryLabel}>Tax</AppText>
            <AppText style={styles.summaryValue}>
              ${orderDetails.tax.toFixed(2)}
            </AppText>
          </View>
          <View style={[styles.summaryRow, { marginTop: 8 }]}>
            <AppText
              style={[styles.summaryLabel, { fontWeight: '600', fontSize: 16 }]}
            >
              Total
            </AppText>
            <AppText
              style={[styles.summaryValue, { fontWeight: '600', fontSize: 16 }]}
            >
              ${orderDetails.totalAmount.toFixed(2)}
            </AppText>
          </View>
        </View>

        {/* Payment Information */}
        <View style={styles.section}>
          <AppText style={[styles.sectionTitle, { marginBottom: 12 }]}>
            Payment Information
          </AppText>
          <View style={styles.paymentCard}>
            <View style={styles.paymentRow}>
              <AppText style={styles.paymentLabel}>Payment Method:</AppText>
              <AppText style={styles.paymentValue}>
                {orderDetails.paymentMethod}
              </AppText>
            </View>
            <View style={styles.paymentRow}>
              <AppText style={styles.paymentLabel}>Payment Status:</AppText>
              <View
                style={[
                  styles.paymentStatus,
                  {
                    backgroundColor:
                      orderDetails.paymentStatus === 'Paid'
                        ? '#E8F5E9'
                        : '#FFF8E1',
                  },
                ]}
              >
                <AppText
                  style={[
                    styles.paymentStatusText,
                    {
                      color:
                        orderDetails.paymentStatus === 'Paid'
                          ? '#4CAF50'
                          : '#FFA000',
                    },
                  ]}
                >
                  {orderDetails.paymentStatus}
                </AppText>
              </View>
            </View>
          </View>
        </View>

        {/* Order Actions */}
        <View style={[styles.section, { marginBottom: 24 }]}>
          <TouchableOpacity style={styles.actionButton}>
            <Icon
              name="refresh"
              size={20}
              color="#2196F3"
              style={styles.actionIcon}
            />
            <AppText style={styles.actionText}>Request Return</AppText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Icon
              name="help-outline"
              size={20}
              color="#2196F3"
              style={styles.actionIcon}
            />
            <AppText style={styles.actionText}>Get Help</AppText>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
  timeline: {
    marginLeft: 12,
    paddingLeft: 20,
    borderLeftWidth: 2,
    borderLeftColor: '#E0E0E0',
  },
  timelineStep: {
    marginBottom: 20,
    position: 'relative',
  },
  timelineDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    position: 'absolute',
    left: -29,
    top: 2,
    borderWidth: 2,
    borderColor: '#fff',
  },
  timelineText: {
    fontWeight: '500',
    fontSize: 14,
    marginBottom: 2,
  },
  timelineDate: {
    fontSize: 12,
    color: '#666',
  },
  trackingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  trackingText: {
    color: '#2196F3',
    marginRight: 4,
  },
  addressCard: {
    backgroundColor: '#F9F9F9',
    borderRadius: 8,
    padding: 16,
  },
  addressName: {
    fontWeight: '600',
    marginBottom: 4,
  },
  addressText: {
    color: '#555',
    lineHeight: 20,
  },
  itemCard: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
  },
  itemDetails: {
    flex: 1,
    justifyContent: 'space-between',
  },
  itemName: {
    fontWeight: '500',
    marginBottom: 4,
  },
  itemMeta: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  itemMetaText: {
    fontSize: 12,
    color: '#666',
    marginRight: 12,
  },
  itemPriceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemPrice: {
    fontWeight: '600',
  },
  itemQuantity: {
    color: '#666',
    fontSize: 14,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    color: '#555',
  },
  summaryValue: {
    fontWeight: '500',
  },
  paymentCard: {
    backgroundColor: '#F9F9F9',
    borderRadius: 8,
    padding: 16,
  },
  paymentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  paymentLabel: {
    color: '#555',
  },
  paymentValue: {
    fontWeight: '500',
  },
  paymentStatus: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  paymentStatusText: {
    fontWeight: '500',
    fontSize: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  actionIcon: {
    marginRight: 12,
  },
  actionText: {
    color: '#2196F3',
    fontWeight: '500',
  },
});

export default OrderDetailsView;
