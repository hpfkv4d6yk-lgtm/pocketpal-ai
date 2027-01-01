import React from 'react';
import {Text, View} from 'react-native';
// Bisect-safe: plain View/Text monogram, no react-native-svg.
export const ModelIcon: React.FC<{name?: string | null; size?: number}> = ({name, size = 30}) => {
  const s = (name || '').toLowerCase();
  let bg = '#ececf1'; let fg = '#111111'; let glyph = '◆';
  if (/qwen|coder/.test(s)) {bg = '#f1eaff'; fg = '#6c3df4'; glyph = 'Q';}
  else if (/lfm/.test(s)) {bg = '#111111'; fg = '#ffffff'; glyph = '◆';}
  else if (/bonsai/.test(s)) {bg = '#e4f6ec'; fg = '#1d9e62'; glyph = '🌿';}
  else if (/minicpm/.test(s)) {bg = '#fff1e0'; fg = '#f5820b'; glyph = 'M';}
  else if (/plamo|translate/.test(s)) {bg = '#ffe9e4'; fg = '#d93a1e'; glyph = '文';}
  else if (/gemma/.test(s)) {bg = '#e8f2ff'; fg = '#2f7df6'; glyph = '✦';}
  return (
    <View style={{width: size, height: size, borderRadius: size / 2, backgroundColor: bg, alignItems: 'center', justifyContent: 'center'}}>
      <Text style={{color: fg, fontSize: size * 0.45, fontWeight: '800'}}>{glyph}</Text>
    </View>
  );
};
export default ModelIcon;
