import React from 'react';
import {View} from 'react-native';
import Svg, {Circle, Path, Rect, Text as SvgText} from 'react-native-svg';
// Official-ish family marks drawn locally (no brand assets shipped, no remote
// URLs): Qwen purple swirl-Q, LFM black diamond, Bonsai leaf, MiniCPM orange
// block, PLaMo red 文, Gemma sparkle.
export const ModelIcon: React.FC<{name?: string | null; size?: number}> = ({name, size = 30}) => {
  const s = (name || '').toLowerCase();
  const r = size / 2;
  let bg = '#ececf1'; let body: React.ReactNode = <Circle cx={r} cy={r} r={r * 0.45} fill="#8a8a9a" />;
  if (/qwen|coder/.test(s)) { bg = '#f1eaff'; body = (<><Path d={`M${r} ${size*0.18} a${r*0.62} ${r*0.62} 0 1 0 ${r*0.62} ${r*0.62}`} stroke="#6c3df4" strokeWidth={size*0.11} fill="none" strokeLinecap="round"/><Path d={`M${size*0.58} ${size*0.62} L${size*0.8} ${size*0.84}`} stroke="#6c3df4" strokeWidth={size*0.11} strokeLinecap="round"/></>); }
  else if (/lfm/.test(s)) { bg = '#111111'; body = <Path d={`M${r} ${size*0.2} L${size*0.8} ${r} L${r} ${size*0.8} L${size*0.2} ${r} Z`} fill="#ffffff" />; }
  else if (/bonsai/.test(s)) { bg = '#e4f6ec'; body = (<><Path d={`M${size*0.72} ${size*0.24} C${size*0.4} ${size*0.26} ${size*0.26} ${size*0.44} ${size*0.28} ${size*0.72} C${size*0.56} ${size*0.72} ${size*0.72} ${size*0.54} ${size*0.72} ${size*0.24} Z`} fill="#1d9e62"/><Path d={`M${size*0.3} ${size*0.7} C${size*0.44} ${size*0.54} ${size*0.58} ${size*0.4} ${size*0.7} ${size*0.28}`} stroke="#ffffff" strokeWidth={size*0.05} fill="none"/></>); }
  else if (/minicpm/.test(s)) { bg = '#fff1e0'; body = (<><Rect x={size*0.24} y={size*0.24} width={size*0.52} height={size*0.52} rx={size*0.14} fill="#f5820b"/><SvgText x={r} y={size*0.66} fontSize={size*0.42} fontWeight="800" fill="#fff" textAnchor="middle">M</SvgText></>); }
  else if (/plamo|translate/.test(s)) { bg = '#ffe9e4'; body = <SvgText x={r} y={size*0.7} fontSize={size*0.52} fontWeight="800" fill="#d93a1e" textAnchor="middle">文</SvgText>; }
  else if (/gemma/.test(s)) { bg = '#e8f2ff'; body = <Path d={`M${r} ${size*0.16} L${size*0.6} ${size*0.4} L${size*0.84} ${r} L${size*0.6} ${size*0.6} L${r} ${size*0.84} L${size*0.4} ${size*0.6} L${size*0.16} ${r} L${size*0.4} ${size*0.4} Z`} fill="#2f7df6" />; }
  return (<View style={{width: size, height: size, borderRadius: r, backgroundColor: bg, borderWidth: 1, borderColor: 'rgba(255,255,255,0.9)', overflow: 'hidden'}}><Svg width={size} height={size}>{body}</Svg></View>);
};
export default ModelIcon;
