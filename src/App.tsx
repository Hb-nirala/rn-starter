import React from 'react';
import { StatusBar, useColorScheme, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import RootNavigator from './navigators/RootNavigator';
import { NavigationContainer } from '@react-navigation/native';
import { WebUrlProvider } from './context/webUrlContext';
import { palette } from './shared/theme';
import { Auth0Provider } from 'react-native-auth0';
import { StripeProvider } from '@stripe/stripe-react-native';
import { Provider, useSelector } from 'react-redux';
import Loader from './components/common/loader/Loader';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './redux/store';

const App = () => {
  const isDark = useColorScheme() === 'dark';
  const isLoading = useSelector((state: any) => state.app.isLoading);
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <Auth0Provider
          domain="dev-szh0km0eso1k8ki4.us.auth0.com"
          clientId="wHGiejBOxhq05qZAJ5MUB2tXXdfLrqT1"
        >
            <StripeProvider
            publishableKey={
              'pk_test_51SVTfj3WM8d8jW72QcwOxqO4IPX0NpaKPNOq0tvV8g0MTrCof3bbDkbvOjIZOmhqEnXkeAi75XRu1F53YV0DpWv000tsypEjmg'
            }
            merchantIdentifier="merchant.identifier" // required for Apple Pay
            urlScheme="your-url-scheme" // required for 3D Secure and bank redirects
          >
            <NavigationContainer>
              <SafeAreaProvider>
                <WebUrlProvider>
                  <SafeAreaView
                    edges={['top', 'right', 'left']}
                    style={{
                      flex: 1,
                      backgroundColor: palette.primaryGreen,
                    }}
                  >
                    <StatusBar
                      translucent={false}
                      backgroundColor={palette.primaryGreen}
                      barStyle={!isDark ? 'light-content' : 'dark-content'}
                    />
                    <RootNavigator />
                    <Loader
                      fullScreen={true}
                      size="large"
                      color="#0000ff"
                      isLoading={isLoading}
                    />
                  </SafeAreaView>
                </WebUrlProvider>
              </SafeAreaProvider>
            </NavigationContainer>
          </StripeProvider>
        </Auth0Provider>
      </PersistGate>
    </Provider>
  );
};

export default App;
