import React, { useEffect } from 'react';
import { addAllProducts, getProducts } from '../../firebaseApi/productsService';
import { FlatList, Image, View } from 'react-native';
import AppText from '../../components/common/appText/AppText';
import Icon from 'react-native-vector-icons/Entypo';
import { useDispatch, useSelector } from 'react-redux';
import { productsStaticArray } from '../../utils/constants/globalConstants';

const HomeView: React.FC = () => {
  const selectCount = useSelector((state: any) => state.cart.count);

  const fetchProducts = async () => {
    try {
      const product = await addAllProducts(productsStaticArray);
      console.log('product', product);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    }
  };

  useEffect(() => {
    fetchProducts();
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
        data={productsStaticArray}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        numColumns={2}
        renderItem={({ item }) => {
          return (
            <View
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
            >
              <Icon
                name="heart-outlined"
                size={24}
                color="gray"
                style={{ alignSelf: 'flex-end' }}
                onPress={() => console.log('heart pressed')}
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
            </View>
          );
        }}
      />
    </View>
  );
};
export default React.memo(HomeView);
