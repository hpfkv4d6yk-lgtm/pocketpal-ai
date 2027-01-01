import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  menuIcon: {
    // Minimum 44pt touch target for iOS accessibility guidelines
    height: 48,
    width: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.65)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
