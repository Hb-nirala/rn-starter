import AboutView from '../screens/about/AboutView';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { palette } from '../shared/theme';
import MultimediaView from '../screens/multimedia/MultimediaView';
import BottomNavigator from './BottomNavigator';
import CustomDrawer from './CustomDrawer';
import Header from '../components/common/header/Header';
import InitiativesView from '../screens/initiatives/InitiativesView';
import SpeechesView from '../screens/speeches/SpeechesView';
import VolunteerView from '../screens/volunteer/VolunteerView';
import ContactView from '../screens/contact/ContactView';
import PrivacyView from '../screens/privacy/PrivacyView';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: true,
        drawerType: 'front',
        headerTitle: '',
        headerStyle: { backgroundColor: palette.primaryGreen },
        headerTintColor: palette.white,
        drawerStyle: { backgroundColor: palette.primaryGreen },
        drawerPosition: 'right',
        drawerLabelStyle: {
          color: palette.white,
        },
        header: ({ navigation }) => (
          <Header menuPress={() => navigation.toggleDrawer()} />
        ),
      }}
      drawerContent={props => <CustomDrawer {...props} />}
    >
      <Drawer.Screen
        name="HomeTabs"
        component={BottomNavigator}
        options={{ title: 'Home' }}
      />
      <Drawer.Screen
        name="about"
        component={AboutView}
        options={{ title: 'About' }}
      />
      <Drawer.Screen
        name="initiatives"
        component={InitiativesView}
        options={{ title: 'Initiatives' }}
      />
      <Drawer.Screen
        name="speeches"
        component={SpeechesView}
        options={{ title: 'Speeches' }}
      />
      <Drawer.Screen
        name="multimedia"
        component={MultimediaView}
        options={{ title: 'Multimedia' }}
      />
      <Drawer.Screen
        name="volunteer"
        component={VolunteerView}
        options={{ title: 'Volunteer' }}
      />
      <Drawer.Screen
        name="contact"
        component={ContactView}
        options={{ title: 'Contact' }}
      />
      <Drawer.Screen
        name="privacy"
        component={PrivacyView}
        options={{ title: 'Privacy Policy' }}
      />
    </Drawer.Navigator>
  );
}
