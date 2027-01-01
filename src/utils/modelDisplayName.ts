// Pocket-MoE 0.8.1: user-facing model names/icons. Quant/file detail is
// technical and hidden in selector + Featured (still in expanded cards).
const QUANT =
  /[-_.\s]*(?:iq\d(?:_[a-z0-9]+)*|q\d(?:_[a-z0-9]+)*|f16|bf16|f32|gguf)\b/gi;

export function cleanModelName(raw?: string | null): string {
  if (!raw) return 'Pocket-MoE Router';
  let s = raw.replace(/\.gguf$/i, '').replace(QUANT, ' ');
  s = s.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();
  // Known families: restore brand casing/spacing lost in file names.
  s = s
    .replace(/\blfm\s?3\b/gi, 'LFM3')
    .replace(/\blfm\s?2\.5\b/gi, 'LFM 2.5')
    .replace(/\bminicpm\s?5\b/gi, 'MiniCPM5')
    .replace(/\bplamo\b/gi, 'PLaMo')
    .replace(/\bqwen\s?2\.5\b/gi, 'Qwen2.5')
    .replace(/\bqwen\s?3\.5\b/gi, 'Qwen3.5')
    .replace(/\bvl\b/gi, 'VL')
    .replace(/\bLFM3 VL\b/g, 'LFM3-VL')
    .replace(/\btranslate\b/gi, 'Translate')
    .replace(/\bcoder\b/gi, 'Coder')
    .replace(/\binstruct\b/gi, 'Instruct')
    .replace(/\bternary\b/gi, 'Ternary')
    .replace(/\bbonsai\b/gi, 'Bonsai')
    .replace(/(\d+(?:\.\d+)?)\s*b\b/gi, '$1B')
    .replace(/\s+/g, ' ')
    .trim();
  return s || 'Pocket-MoE Router';
}

export type ModelIcon = {glyph: string; bg: string; fg: string};
// Family avatar (no brand assets shipped): glyph on tinted glass circle.
export function modelFamilyIcon(raw?: string | null): ModelIcon {
  const s = (raw || '').toLowerCase();
  if (/bonsai/.test(s)) return {glyph: '🌿', bg: 'rgba(52,199,123,0.20)', fg: '#1d7a4c'};
  if (/lfm/.test(s)) return {glyph: '◆', bg: 'rgba(124,77,255,0.18)', fg: '#5e35c9'};
  if (/minicpm/.test(s)) return {glyph: '▦', bg: 'rgba(255,149,0,0.20)', fg: '#b25e00'};
  if (/plamo|translate/.test(s)) return {glyph: '文A', bg: 'rgba(255,120,80,0.20)', fg: '#c2410c'};
  if (/qwen|coder/.test(s)) return {glyph: '◐', bg: 'rgba(0,122,255,0.16)', fg: '#0057b8'};
  if (/gemma/.test(s)) return {glyph: '✦', bg: 'rgba(90,200,250,0.22)', fg: '#0369a1'};
  return {glyph: '○', bg: 'rgba(120,120,140,0.16)', fg: '#55556a'};
}
