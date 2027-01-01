import {StyleSheet} from 'react-native';
// Liquid Glass (no blur dep: translucent 0.55 + specular border; true backdrop blur needs @react-native-community/blur native dep), specular top border, soft purple shadow.
// No blur dep in package.json, so no new native module.
export const styles = StyleSheet.create({
  container: {flexShrink: 1, alignItems: 'center'},
  glassPill: {flexDirection:'row',alignItems:'center',gap:8,paddingHorizontal:14,paddingVertical:8,borderRadius:999,backgroundColor:'rgba(255,255,255,0.55)',borderWidth:1,borderColor:'rgba(255,255,255,0.75)',borderTopColor:'rgba(255,255,255,0.95)',shadowColor:'#000000',shadowOpacity:0.16,shadowRadius:16,shadowOffset:{width:0,height:6},elevation:4},
  avatar:{width:30,height:30,borderRadius:15,alignItems:'center',justifyContent:'center',borderWidth:1,borderColor:'rgba(255,255,255,0.8)'},
  avatarGlyph:{fontSize:14,fontWeight:'700'},
  title: {fontSize: 17, fontWeight: '600', color: '#111111'},
  chevron: {color: '#6f6a7a', fontSize: 18, fontWeight: '600'},
});
