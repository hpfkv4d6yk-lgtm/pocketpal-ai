import React,{useEffect,useRef} from 'react';
import {Animated,Easing,StyleSheet,ViewStyle} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
// 0.8.2: blue smooth-change background. Two blue gradients crossfade
// slowly (opacity loop) so colour drifts iOS-style, no layout cost.
export const BLUE_GRADIENT_A=['#bcd7ff','#e3efff','#f4f8ff','#ffffff'];
export const BLUE_GRADIENT_B=['#a8c8ff','#d6e7ff','#eef5ff','#ffffff'];
export const BlueGradientBackground=({style}:{style?:ViewStyle})=>{
 const v=useRef(new Animated.Value(0)).current;
 useEffect(()=>{const a=Animated.loop(Animated.sequence([
  Animated.timing(v,{toValue:1,duration:9000,easing:Easing.inOut(Easing.ease),useNativeDriver:true}),
  Animated.timing(v,{toValue:0,duration:9000,easing:Easing.inOut(Easing.ease),useNativeDriver:true})]));
  a.start();return()=>a.stop();},[v]);
 return(<>
  <LinearGradient colors={BLUE_GRADIENT_A} locations={[0,0.35,0.7,1]} style={[StyleSheet.absoluteFill,style]}/>
  <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill,{opacity:v}]}>
   <LinearGradient colors={BLUE_GRADIENT_B} locations={[0,0.35,0.7,1]} style={StyleSheet.absoluteFill}/>
  </Animated.View></>);};
