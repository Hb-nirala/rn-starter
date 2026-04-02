import { StyleSheet, View } from 'react-native';
import { palette } from '../../shared/theme';
import AppText from '../../components/common/appText/AppText';
import React from 'react';

const SettingsView: React.FC = (): React.JSX.Element => {
  return (
    <View style={styles.container}>
      <AppText>Settings</AppText>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    gap: 16,
    padding: 24,
    backgroundColor: palette.background,
  },
});
export default SettingsView;
