import { useState } from 'react';
import { useAuth0 } from 'react-native-auth0';
import auth from '@react-native-firebase/auth';
import { useDispatch } from 'react-redux';
import { login } from '../../../redux/authSlice';

interface User {
  nickname?: string;
  name?: string;
  picture?: string;
  email?: string;
  updatedAt?: string;
  emailVerified?: boolean;
  sub?: string;
}

export default function useLoginViewModel(props: any) {
  const { authorize, user, isLoading, error } = useAuth0();
  const [userData, setUserData] = useState<User | null>(null);
  const dispatch = useDispatch();
  const { clearSession } = useAuth0();

  const loginWithAuth0 = async () => {
    await authorize()
      .then(res => {
        console.log('res', res);
        console.log('accessToken', res.accessToken);
        console.log('idToken', res.idToken);
        console.log('user', user?.id);
        console.log('refreshToken', res.refreshToken);
        console.log('scope', res.scope);
        console.log('tokenType', res.tokenType);
        if (res.accessToken) {
          props.navigation.replace('MainTabs');
          console.log('user', user);
          setUserData(user);
          dispatch(
            login({
              provider: 'auth0',
              user: user,
            }),
          );
        }
      })
      .catch(err => {
        console.log('err', err);
      });
    console.log('error', error);
    console.log('isLoading', isLoading);
  };

  const loginWithFirebaseAuth = async (email: string, password: string) => {
    try {
      const response = await auth().signInWithEmailAndPassword(email, password);
      console.log('response', response);
      if (response.user) {
        props.navigation.replace('MainTabs');
        console.log('user', response.user);
        dispatch(
          login({
            provider: 'firebase',
            user: {
              uid: response.user.uid,
              nickname: response.user.displayName,
              name: response.user.displayName,
              picture: response.user.photoURL,
              email: response.user.email,
              emailVerified: response.user.emailVerified,
              creationTime: response.user.metadata.creationTime,
              lastSignInTime: response.user.metadata.lastSignInTime,
            },
          }),
        );
      }
      return response;
    } catch (error) {
      console.log('error', error);
    }
  };

  const registerWithFirebaseAuth = async (email: string, password: string) => {
    try {
      const response = await auth().createUserWithEmailAndPassword(
        email,
        password,
      );
      console.log('response', response);
      if (response.user) {
        props.navigation.replace('Login');
        console.log('user', response.user);
      }
      return response;
    } catch (error) {
      console.log('error', error);
    }
  };

  const logoutWithFirebaseAuth = async () => {
    try {
      await auth().signOut();
    } catch (error) {
      console.log('error', error);
    }
  };

  const logoutWithAuth0 = async () => {
    await clearSession()
      .then(res => {
        console.log('logout', res);
      })
      .catch(err => {
        console.log('logout error', err);
      });
  };

  return {
    userData,
    loginWithAuth0,
    loginWithFirebaseAuth,
    registerWithFirebaseAuth,
    logoutWithFirebaseAuth,
    logoutWithAuth0,
  };
}
