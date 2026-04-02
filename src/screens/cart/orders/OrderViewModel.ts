import { useDispatch, useSelector } from 'react-redux';
import { db } from '../../../config/Firebase';
import {
  addDoc,
  collection,
  getDocs,
  query,
  Timestamp,
  where,
} from 'firebase/firestore';
import { setOrdersList } from '../../../redux/features/orders/orderSlice';
import { OrderDetails } from '../../../type/OrderTypes';

export default function useOrderViewModel() {
  const user = useSelector((state: any) => state.auth.user);
  const dispatch = useDispatch();

  const addOrderDetailsToFirebase = async (orderDetails: OrderDetails) => {
    const ordersRef = collection(db, 'orders');
    return await addDoc(ordersRef, {
      ...orderDetails,
      createdAt: Timestamp.now(),
    });
  };

  const getOrderFromFirebase = async () => {
    if (!user?.uid) {
      return [];
    }
    const getOrderListQuery = query(
      collection(db, 'orders'),
      where('userId', '==', user?.uid),
    );
    const snapshot = await getDocs(getOrderListQuery);
    const orders: OrderDetails[] = snapshot.docs.map(doc => {
      const data = doc.data() as OrderDetails;
      return {
        ...data,
        id: doc.id,
      };
    });
    console.log(' orders:', orders);
    dispatch(setOrdersList(orders as any));
    return orders;
  };

  return {
    addOrderDetailsToFirebase,
    getOrderFromFirebase,
  };
}
