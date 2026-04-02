import React from 'react';
import { View, Image, StyleSheet, Pressable } from 'react-native';
import AppText from '../../../components/common/appText/AppText';
import { palette } from '../../../shared/theme';
import { useAuth0 } from 'react-native-auth0';
import Button from '../../../components/common/button/Button';

interface User {
  nickname?: string;
  name?: string;
  picture?: string;
  email?: string;
  updatedAt?: string;
  emailVerified?: boolean;
  sub?: string;
}

const WelcomeView = (props: any) => {
  const { authorize, user, isLoading, error } = useAuth0();
  const [userData, setUserData] = React.useState<User | null>(null);

  // const login = async () => {
  //   await authorize()
  //     .then(res => {
  //       console.log('res', res);
  //       console.log('accessToken', res.accessToken);
  //       console.log('idToken', res.idToken);
  //       console.log('refreshToken', res.refreshToken);
  //       console.log('scope', res.scope);
  //       console.log('tokenType', res.tokenType);
  //       if (res.accessToken) {
  //         props.navigation.replace('MainTabs');
  //         console.log('user', user);
  //         setUserData(user);
  //       }
  //     })
  //     .catch(err => {
  //       console.log('err', err);
  //     });
  //   console.log('error', error);
  //   console.log('isLoading', isLoading);
  // };

  if (isLoading) {
    return (
      <View>
        <AppText>SDK is Loading</AppText>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Image
        style={styles.logo}
        source={require('../../../assets/shop_logo.png')}
        resizeMode="cover"
      />
      <AppText style={styles.title}>Welcome</AppText>
      <Button
        title="Get Started"
        onPress={() => {
          props.navigation.navigate('Login');
        }}
        buttonStyle={styles.button}
      />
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
  button: {
    backgroundColor: palette.primaryGreen,
    padding: 8,
    borderRadius: 8,
    alignItems: 'center',
    width: '80%',
  },
  buttonText: {
    color: palette.background,
    fontSize: 16,
    fontWeight: '700',
  },
});

export default WelcomeView;
