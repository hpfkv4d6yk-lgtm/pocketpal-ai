import React from 'react';
import {StyleSheet, View, ViewStyle} from 'react-native';
// Bisect-safe: plain View, no LinearGradient/Animated/hooks.
export const BlueGradientBackground = ({style}: {style?: ViewStyle}) => (
  <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.bg, style]} />
);
const styles = StyleSheet.create({bg: {backgroundColor: '#dbeafe', zIndex: -1}});
