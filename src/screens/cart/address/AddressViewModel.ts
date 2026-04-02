import { useDispatch, useSelector } from 'react-redux';
import { db } from '../../../config/Firebase';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { setAddress } from '../../../redux/features/address/addressSlice';
import { Address } from '../../../type/AddressTypes';

export default function useAddressViewModel() {
  const user = useSelector((state: any) => state.auth.user);
  const dispatch = useDispatch();

  const addAddressToFirebase = async (address: Address) => {
    const addressRef = collection(db, 'addresses');
    return await addDoc(addressRef, {
      ...address,
      createdAt: Timestamp.now(),
    });
  };

  const getAddressFromFirebase = async () => {
    if (!user?.uid) {
      return [];
    }
    const getAddressQuery = query(
      collection(db, 'addresses'),
      where('userId', '==', user?.uid),
    );
    const snapshot = await getDocs(getAddressQuery);
    const addresses: Address[] = snapshot.docs.map(doc => {
      const data = doc.data() as Address;
      return {
        id: doc.id,
        ...data,
      };
    });
    dispatch(setAddress(addresses));
    return addresses;
  };

  const updateAddressToFirebase = async (
    addressId: string,
    updatedAddress: Address,
  ) => {
    if (!user?.uid) {
      throw new Error('User not authenticated');
    }
    const updateAddress = doc(db, 'addresses', addressId);
    await updateDoc(updateAddress, updatedAddress as any)
      .then(() => {
        getAddressFromFirebase();
        console.log('Address updated successfully');
      })
      .catch(error => {
        console.error('Error updating address:', error);
        throw error;
      });

    return updateAddress;
  };

  const deleteAddressFromFirebase = async (addressId: string) => {
    if (!user?.uid) {
      throw new Error('User not authenticated');
    }
    const addressDoc = doc(db, 'addresses', addressId);
    await deleteDoc(addressDoc)
      .then(() => {
        getAddressFromFirebase();
        console.log('Address deleted successfully');
      })
      .catch(error => {
        console.error('Error deleting address:', error);
        throw error;
      });
  };

  const setAsDefault = async (addressId: string) => {
    if (!user?.uid) {
      throw new Error('User not authenticated');
    }
    const updateAddress = doc(db, 'addresses', addressId);
    await updateDoc(updateAddress, { isDefault: true } as any)
      .then(() => {
        getAddressFromFirebase();
        console.log('Address updated successfully');
      })
      .catch(error => {
        console.error('Error updating address:', error);
        throw error;
      });
    return updateAddress;
  };

  return {
    addAddressToFirebase,
    getAddressFromFirebase,
    updateAddressToFirebase,
    deleteAddressFromFirebase,
    setAsDefault,
  };
}
