import React, { useEffect } from 'react';
import { View, Image, ActivityIndicator, StyleSheet } from 'react-native';
import { palette } from '../../shared/theme';
import AppText from '../../components/common/appText/AppText';
import { useAuth0 } from 'react-native-auth0';
import { useSelector } from 'react-redux';

const SplashView = (props: any) => {
  const { user } = useAuth0();
  const isLoggedIn = useSelector((state: any) => state.auth.isLoggedIn);
  const userData = useSelector((state: any) => state.auth.user);
  const provider = useSelector((state: any) => state.auth.provider);

  console.log('isLoggedIn', isLoggedIn);
  console.log('userData', userData);
  console.log('provider', provider);

  useEffect(() => {
    setTimeout(() => {
      if (!isLoggedIn) {
        props.navigation.replace('MainTabs');
      } else {
        props.navigation.replace('Auth');
      }
    }, 2000);
  }, [isLoggedIn]);

  return (
    <View style={styles.container}>
      <Image
        style={styles.logo}
        source={require('../../assets/shop_logo.png')}
        resizeMode="cover"
      />
      <AppText style={styles.title}>Ecom</AppText>
      <ActivityIndicator size="small" color={palette.primaryGreen} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: palette.background,
  },
  logo: { width: 120, height: 120, marginBottom: 4, borderRadius: 20 },
  title: { fontSize: 20, fontWeight: '700', color: palette.text },
  hint: { fontSize: 12, color: palette.textMuted },
});

export default SplashView;
