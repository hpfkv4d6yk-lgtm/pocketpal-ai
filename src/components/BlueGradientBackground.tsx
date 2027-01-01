import React from 'react';
import {StyleSheet, View, ViewStyle} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
// 0.8.5 crash fix: static blue gradient, no Animated loop/hooks.
export const BLUE_GRADIENT = ['#bcd7ff', '#e3efff', '#f4f8ff', '#ffffff'];
export const BlueGradientBackground = ({style}: {style?: ViewStyle}) => (
  <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.behind, style]}>
    <LinearGradient
      colors={BLUE_GRADIENT}
      locations={[0, 0.35, 0.7, 1]}
      style={StyleSheet.absoluteFill}
    />
  </View>
);
const styles = StyleSheet.create({behind: {zIndex: -1}});
