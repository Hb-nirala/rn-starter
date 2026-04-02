import React, { JSX, useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  FlatList,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Button from '../../../components/common/button/Button';
import {
  setDefaultAddress,
  removeAddress,
} from '../../../redux/features/address/addressSlice';
import AppText from '../../../components/common/appText/AppText';
import { palette } from '../../../shared/theme';
import Header from '../../../components/common/header/Header';
import { CartNavigatorStackParamList } from '../../../navigators/CartNavigator';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp, useRoute } from '@react-navigation/native';
import useAddressViewModel from './AddressViewModel';
import { Timestamp } from '@firebase/firestore';
import { Address } from '../../../type/AddressTypes';

type AddressNavigationProp = {
  navigation: NativeStackNavigationProp<
    CartNavigatorStackParamList,
    'AddressScreen'
  >;
  route: RouteProp<CartNavigatorStackParamList, 'AddressScreen'>;
};

const AddressView: React.FC<AddressNavigationProp> = (props): JSX.Element => {
  const { amount } = props.route.params;
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [isAddressEdit, setIsAddressEdit] = useState(false);
  const dispatch = useDispatch();
  const [address, setAddress] = useState<Address>({
    fullName: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    postalCode: '',
    landmark: '',
    country: '',
  });

  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  
  const {
    addAddressToFirebase,
    getAddressFromFirebase,
    deleteAddressFromFirebase,
    updateAddressToFirebase,
    setAsDefault
  } = useAddressViewModel();
  const user = useSelector((state: any) => state.auth.user);
  const savedAddresses: Address[] = useSelector(
    (state: any) => state.address.addresses || [],
  );

  useEffect(() => {
    getAddressFromFirebase();
  }, []);

  const handleInputChange = (field: keyof typeof address, value: string) => {
    setAddress(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveAddress = () => {
    // Validate inputs
    if (
      !user?.uid ||
      !address.fullName ||
      !address.phone ||
      !address.addressLine1 ||
      !address.city ||
      !address.postalCode ||
      !address.state ||
      !address.country
    ) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    // TODO: Dispatch action to save address to Redux
    const finalAddress = {
      ...address,
      userId: user.uid,
      isDefault: savedAddresses.length === 0,
      createdAt: Timestamp.now(),
    };
    addAddressToFirebase(finalAddress)
      .then(() => {
        getAddressFromFirebase();
        setIsAddingNew(false);
      })
      .catch(error => {
        console.error('Error adding address:', error);
        Alert.alert('Error', 'Failed to add address. Please try again.');
      });

    // Reset form
    setAddress({
      fullName: '',
      phone: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      postalCode: '',
      landmark: '',
      country: '',
    });
    setIsAddingNew(false);
  };

  const handleEditAddress = (addressId: string) => {
    // Validate inputs
    if (
      !user?.uid ||
      !address.fullName ||
      !address.phone ||
      !address.addressLine1 ||
      !address.city ||
      !address.postalCode ||
      !address.state ||
      !address.country
    ) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    // TODO: Dispatch action to save address to Redux
    const finalAddress = {
      ...address,
      userId: user.uid,
      isDefault: savedAddresses.length === 0,
      createdAt: Timestamp.now(),
    };
    updateAddressToFirebase(addressId, finalAddress)
      .then(() => {
        getAddressFromFirebase();
        setIsAddressEdit(false);
        setIsAddingNew(false);
      })
      .catch(error => {
        console.error('Error adding address:', error);
        Alert.alert('Error', 'Failed to add address. Please try again.');
      });

    // Reset form
    setAddress({
      fullName: '',
      phone: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      postalCode: '',
      landmark: '',
      country: '',
    });
    setIsAddingNew(false);
    setIsAddressEdit(false);
  };

  const handleCancelAddress = () => {
    setAddress({
      fullName: '',
      phone: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      postalCode: '',
      landmark: '',
      country: '',
    });
    setIsAddingNew(false);
    setIsAddressEdit(false);
  };

  const handlePayment = () => {
    const defaultAddress = savedAddresses.find(addr => addr.isDefault);
    if (!defaultAddress) {
      Alert.alert('Error', 'Please select a default address for payment.');
      return;
    }
    console.log('Selected address for payment:', defaultAddress);
    props.navigation.navigate('PaymentScreen', {
      amount: amount,
      shippingAddress: defaultAddress,
    });
  };

  const renderAddressItem = ({ item }: { item: Address }) => {
    return (
      <View style={styles.addressCard}>
        <View style={styles.addressHeader}>
          <Text style={styles.addressName}>{item.fullName}</Text>
          {item.isDefault && (
            <View style={styles.defaultBadge}>
              <Text style={styles.defaultBadgeText}>Default</Text>
            </View>
          )}
        </View>
        <Text style={styles.addressText}>{item.addressLine1}</Text>
        <Text style={styles.addressText}>
          {item.city}, {item.state} - {item.postalCode}
        </Text>
        <Text style={styles.addressText}>Phone: {item.phone}</Text>

        <View style={styles.addressActions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => setAsDefault(item.id as string)}
            disabled={item.isDefault}
          >
            <Icon
              name={item.isDefault ? 'check-circle' : 'radio-button-unchecked'}
              size={20}
              color={item.isDefault ? '#4CAF50' : '#666'}
            />
            <Text
              style={[styles.actionText, item.isDefault && styles.defaultText]}
            >
              {item.isDefault ? 'Default Address' : 'Set as Default'}
            </Text>
          </TouchableOpacity>
          <View style={styles.actionButtonContainer}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => {
                setAddress(item);
                setIsAddingNew(true);
                setIsAddressEdit(true);
              }}
            >
              <Icon name="edit" size={20} color={palette.textMuted} />
              <Text style={[styles.actionText, { color: palette.textMuted }]}>
                Edit
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => deleteAddressFromFirebase(item.id as string)}
            >
              <Icon name="delete" size={20} color={palette.red} />
              <Text style={[styles.actionText, { color: palette.red }]}>
                Remove
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  const renderEmptyList = () => {
    return (
      <View
        style={{
          marginTop: 30,
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Icon name="location-off" size={50} color="#ccc" />
        <Text style={[styles.emptyText, { fontSize: 16, textAlign: 'center' }]}>
          No saved addresses yet
        </Text>
        <Button
          title="Add Your First Address"
          onPress={() => setIsAddingNew(true)}
          buttonTextStyle={styles.addFirstButtonText}
        />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Header
        onBackPress={() => {
          isAddingNew ? setIsAddingNew(false) : props.navigation.goBack();
        }}
        title={
          isAddingNew
            ? 'Add New Address'
            : isAddressEdit
            ? 'Edit Address'
            : 'Address'
        }
      />
      <ScrollView style={styles.scrollView}>
        {!isAddingNew ? (
          <>
            <View style={styles.headerContainer}>
              <AppText style={styles.headerText}>Saved Addresses</AppText>
              <TouchableOpacity
                style={styles.addIconStyle}
                onPress={() => setIsAddingNew(true)}
              >
                <Icon name="add" size={20} color={palette.background} />
              </TouchableOpacity>
            </View>

            <FlatList
              data={savedAddresses}
              keyExtractor={(item, index) => `${item.id}-${index}`}
              renderItem={renderAddressItem}
              ListEmptyComponent={renderEmptyList}
            />
            {savedAddresses.length === 0 ? null : (
              <Button
                title="Next"
                onPress={() => {
                  handlePayment();
                }}
                buttonStyle={styles.addButton}
                buttonTextStyle={styles.addButtonText}
              />
            )}
          </>
        ) : (
          <View style={styles.formContainer}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={styles.input}
              value={address.fullName}
              onChangeText={text => handleInputChange('fullName', text)}
              placeholder="Enter full name"
            />

            <Text style={styles.label}>Phone Number</Text>
            <TextInput
              style={styles.input}
              value={address.phone}
              onChangeText={text => handleInputChange('phone', text)}
              placeholder="Enter phone number"
              keyboardType="phone-pad"
            />

            <Text style={styles.label}>{'Address Line 1'}</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={address.addressLine1}
              onChangeText={text => handleInputChange('addressLine1', text)}
              placeholder="Address Line 1"
              multiline
              numberOfLines={3}
            />
            <Text style={styles.label}>{'Address Line 2'}</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={address.addressLine2}
              onChangeText={text => handleInputChange('addressLine2', text)}
              placeholder="Address Line 2"
              multiline
              numberOfLines={3}
            />
            <Text style={styles.label}>{'Landmark'}</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={address.landmark}
              onChangeText={text => handleInputChange('landmark', text)}
              placeholder="Landmark"
              multiline
              numberOfLines={3}
            />

            <View style={styles.row}>
              <View style={styles.halfInputContainer}>
                <Text style={styles.label}>City</Text>
                <TextInput
                  style={[styles.input, styles.halfInput]}
                  value={address.city}
                  onChangeText={text => handleInputChange('city', text)}
                  placeholder="City"
                />
              </View>

              <View style={styles.halfInputContainer}>
                <Text style={styles.label}>Pincode</Text>
                <TextInput
                  style={[styles.input, styles.halfInput]}
                  value={address.postalCode}
                  onChangeText={text => handleInputChange('postalCode', text)}
                  placeholder="Pincode"
                  keyboardType="number-pad"
                />
              </View>
            </View>

            <Text style={styles.label}>State</Text>
            <TextInput
              style={styles.input}
              value={address.state}
              onChangeText={text => handleInputChange('state', text)}
              placeholder="State"
            />
            <Text style={styles.label}>{'Country'}</Text>
            <TextInput
              style={styles.input}
              value={address.country}
              onChangeText={text => handleInputChange('country', text)}
              placeholder="Country"
            />

            <View style={styles.buttonContainer}>
              <Button
                title="Cancel"
                onPress={() => {
                  handleCancelAddress();
                }}
                buttonStyle={[styles.button, styles.cancelButton]}
              />
              <Button
                title="Save Address"
                onPress={() => {
                  if (isAddressEdit) {
                    handleEditAddress(address.id!);
                  } else {
                    handleSaveAddress();
                  }
                }}
                buttonStyle={[styles.button]}
              />
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flexGrow: 1,
    padding: 16,
  },
  headerText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#333',
  },
  addButton: {
    alignSelf: 'center',
  },
  addButtonText: {
    color: palette.background,
    fontSize: 14,
  },
  addressCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#eee',
  },
  addressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  addressName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  defaultBadge: {
    backgroundColor: '#e3f2fd',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  defaultBadgeText: {
    color: '#1976d2',
    fontSize: 12,
  },
  addressText: {
    color: '#666',
    marginBottom: 4,
    lineHeight: 20,
  },
  addressActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionText: {
    marginLeft: 6,
    color: '#666',
  },
  defaultText: {
    color: '#4CAF50',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    top: '150%',
  },
  emptyText: {
    marginTop: 16,
    marginBottom: 24,
    color: '#999',
    fontSize: 16,
  },
  addFirstButton: {
    backgroundColor: '#6200ee',
    borderRadius: 4,
    paddingHorizontal: 24,
  },
  addFirstButtonText: {
    color: palette.background,
    fontSize: 14,
  },
  formContainer: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 30,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  label: {
    fontSize: 14,
    color: '#333',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#f9f9f9',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 4,
    padding: 12,
    marginBottom: 16,
    fontSize: 14,
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInputContainer: {
    width: '48%',
  },
  halfInput: {
    width: '100%',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  button: {
    width: '45%',
    paddingVertical: 12,
  },
  cancelButton: {
    backgroundColor: '#f5f5f5',
    marginRight: 8,
  },
  cancelButtonText: {
    color: '#333',
  },
  saveButtonText: {
    color: '#fff',
  },
  formHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
    paddingVertical: 5,
  },
  addIconStyle: {
    backgroundColor: palette.primaryGreen,
    fontSize: 20,
    padding: 5,
    borderRadius: 5,
  },
  actionButtonContainer: {
    flexDirection: 'row',
    columnGap: 5,
  },
});

export default AddressView;
