import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import AppText from '../../components/common/appText/AppText';
import { useAuth0 } from 'react-native-auth0';
import Button from '../../components/common/button/Button';
import { useSelector } from 'react-redux';
import useProfileViewModel from './ProfileViewModel';
import RNCalendarEvents from 'react-native-calendar-events';

const ProfileView: React.FC = (props: any): React.JSX.Element => {
  const { user } = useAuth0();
  const { onLogoutPress } = useProfileViewModel(props);
  const userData = useSelector((state: any) => state.auth.user);

  const handleAddEventToCalender = async () => {
    const status = await RNCalendarEvents.requestPermissions();
    if (status === 'authorized') {
      console.log('status', status);
      const eventAddedResponse = await RNCalendarEvents.saveEvent(
        'Team Meeting',
        {
          startDate: '2025-12-07T10:00:00.000Z',
          endDate: '2025-12-09T11:00:00.000Z',
          location: 'Office / Zoom',
          notes: 'Monthly review meeting',
        },
      );
      console.log('eventAddedResponse', eventAddedResponse);
    }
    return status === 'authorized';
  };

  return (
    <View style={styles.containerStyle}>
      <View style={styles.statsContainer}>
        {user?.picture ? (
          <Image source={{ uri: user.picture }} style={styles.image} />
        ) : (
          <Image
            source={require('../../assets/logo.png')}
            style={styles.image}
          />
        )}
        <View>
          <AppText>Name : {userData?.name || '-'}</AppText>
          <AppText>Email : {userData?.email || '-'}</AppText>
          <AppText>Nickname : {userData?.nickname || '-'}</AppText>
        </View>
      </View>
      <Button
        title="Logout"
        onPress={() => onLogoutPress()}
        buttonStyle={styles.buttonStyle}
      />
      <Button
        title="Settings"
        onPress={() => props.navigation.navigate('Settings')}
        buttonStyle={styles.buttonStyle}
      />
      <Button
        title="Orders"
        onPress={() => props.navigation.navigate('OrderListing')}
        buttonStyle={styles.buttonStyle}
      />
      <Button
        title="Add Event to calender"
        onPress={() => {
          handleAddEventToCalender();
        }}
        buttonStyle={styles.buttonStyle}
      />
       <Button
        title="3D"
        onPress={() => {
          props.navigation.navigate('Speeches');
        }}
        buttonStyle={styles.buttonStyle}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  statsContainer: {
    marginBottom: 30,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    flexWrap: 'wrap',
    width: '80%',
    // alignItems: 'center',
    justifyContent: 'center',
  },
  containerStyle: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  buttonStyle: {
    marginBottom: 10,
  },
});
export default ProfileView;
