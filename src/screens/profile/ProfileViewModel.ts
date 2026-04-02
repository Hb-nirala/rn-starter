import { Alert } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../redux/authSlice';
import useLoginViewModel from '../authentication/login/LoginViewModel';

export default function useProfileViewModel(props: any) {
  const dispatch = useDispatch();
  const { logoutWithFirebaseAuth, logoutWithAuth0 } = useLoginViewModel(props);
  const provider = useSelector((state: any) => state.auth.provider);

  const onLogoutPress = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      {
        text: 'Cancel',
        onPress: () => console.log('Cancel Pressed'),
        style: 'cancel',
      },
      {
        text: 'Logout',
        onPress: () => handleLogoutPress(),
      },
    ]);
  };

  const handleLogoutPress = () => {
    console.log('654164', provider);
    if (provider === 'auth0') {
      logoutWithAuth0();
      dispatch(logout());
      props.navigation.replace('Auth');
    } else if (provider === 'firebase') {
      logoutWithFirebaseAuth();
      dispatch(logout());
      props.navigation.replace('Auth');
    }
  };

  return {
    onLogoutPress,
  };
}
