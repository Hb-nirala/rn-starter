import React, { useContext } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { palette } from '../../shared/theme';
import { WebUrlContext } from '../../context/webUrlContext';

const WebViewComponent = ({ url }: { url?: string }) => {
  const insets = useSafeAreaInsets();
  const { currentUrl } = useContext(WebUrlContext);
  console.log('WebView URL:', url || currentUrl);
  console.log('Safe area insets:', insets);
  return (
    <View style={[styles.container]}>
      <Text style={styles.placeholderText}>WebView Component Placeholder</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.primaryGreen,
  },
  placeholderText: {
    color: 'white',
    fontSize: 18,
    textAlign: 'center',
  },
});
export default WebViewComponent;
