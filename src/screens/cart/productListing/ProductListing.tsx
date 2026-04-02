import React, { useEffect, useState } from 'react';
import { FlatList, Image, Pressable, View } from 'react-native';
import AppText from '../../../components/common/appText/AppText';
import Icon from 'react-native-vector-icons/Entypo';
import { useDispatch, useSelector } from 'react-redux';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CartNavigatorStackParamList } from '../../../navigators/CartNavigator';
import {
  addAllProducts,
  getProducts,
  Product,
} from '../../../firebaseApi/productsService';
import { productsStaticArray } from '../../../utils/constants/globalConstants';
import { setLoading } from '../../../redux/appSlice';
import {
  addItemsToWhishlist,
  CartItem,
  removeItemFromWhishlist,
} from '../../../redux/features/cart/cartSlice';

type ProductListingNavigationProp = {
  navigation: NativeStackNavigationProp<
    CartNavigatorStackParamList,
    'ProductListing'
  >;
};

const ProductListing: React.FC<ProductListingNavigationProp> = (
  props,
): React.JSX.Element => {
  const [productData, setProductData] = useState<Product[]>([]);
  const wishlistItems = useSelector((state: any) => state.cart.wishlistItems);

  const fetchProducts = async () => {
    try {
      const products = await getProducts();
      console.log('products', products);
      setProductData(products);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    }
  };

  const uploadProducts = async () => {
    try {
      dispatch(setLoading(true));
      const products = await addAllProducts(productsStaticArray);
      dispatch(setLoading(false));
      console.log('products', products);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    }
  };

  useEffect(() => {
    fetchProducts();
    // uploadProducts();
  }, []);

  const dispatch = useDispatch();

  return (
    <View
      style={{
        flex: 1,
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <FlatList
        data={productData || productsStaticArray}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        numColumns={2}
        renderItem={({ item }) => {
          const alreadyInWishlist = wishlistItems.some(
            (wishItem: CartItem) => wishItem.id === item.id,
          );
          return (
            <Pressable
              style={{
                width: '45%',
                margin: 10,
                padding: 10,
                backgroundColor: '#fff',
                borderRadius: 10,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.25,
                shadowRadius: 3.84,
                elevation: 5,
              }}
              onPress={() => {
                props.navigation.navigate('ProductDetails', { product: item });
              }}
            >
              <Icon
                name={alreadyInWishlist ? 'heart' : 'heart-outlined'}
                size={24}
                color={alreadyInWishlist ? 'red' : 'gray'}
                style={{ alignSelf: 'flex-end' }}
                onPress={() => {
                  alreadyInWishlist
                    ? dispatch(removeItemFromWhishlist(item.id))
                    : dispatch(addItemsToWhishlist(item as CartItem));
                }}
              />
              <Image
                source={{
                  uri: item.image,
                }}
                style={{
                  width: 100,
                  height: 100,
                  borderRadius: 10,
                  alignSelf: 'center',
                }}
              />
              <AppText style={{ fontSize: 16 }} numberOfLines={1}>
                {item.title}
              </AppText>
              <AppText style={{ fontSize: 16 }}>{`₹ ${item.price}`}</AppText>
            </Pressable>
          );
        }}
      />
    </View>
  );
};
export default React.memo(ProductListing);
