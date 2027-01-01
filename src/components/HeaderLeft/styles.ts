import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  menuIcon: {
    // Minimum 44pt touch target for iOS accessibility guidelines
    height: 48,
    width: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.45)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.75)',
    borderTopColor: 'rgba(255,255,255,0.95)',
    shadowColor: '#000000',
    shadowOpacity: 0.14,
    shadowRadius: 14,
    shadowOffset: {width: 0, height: 6},
    elevation: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
