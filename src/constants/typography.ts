import { Platform } from 'react-native';
export const fonts = {
  serif: Platform.select({ web: 'Georgia, serif', default: 'Georgia' }),
  sans: Platform.select({ web: '-apple-system, sans-serif', default: 'System' }),
};
export const typography = {
  h1: { fontFamily: fonts.serif, fontSize: 34, fontWeight: '600' as const, color: '#1F1B18' },
  h2: { fontFamily: fonts.serif, fontSize: 26, fontWeight: '600' as const, color: '#1F1B18' },
  h3: { fontFamily: fonts.serif, fontSize: 20, fontWeight: '600' as const, color: '#1F1B18' },
  h4: { fontFamily: fonts.serif, fontSize: 17, fontWeight: '600' as const, color: '#1F1B18' },
  body: { fontFamily: fonts.sans, fontSize: 15, color: '#1F1B18' },
  bodyMuted: { fontFamily: fonts.sans, fontSize: 14, color: '#7A7268' },
  small: { fontFamily: fonts.sans, fontSize: 12, fontWeight: '500' as const, color: '#7A7268' },
  label: { fontFamily: fonts.sans, fontSize: 12, fontWeight: '600' as const, color: '#7A7268', letterSpacing: 0.5 },
  button: { fontFamily: fonts.sans, fontSize: 15, fontWeight: '600' as const, color: '#FFFFFF' },
};
export default typography;