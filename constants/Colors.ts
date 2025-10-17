// Naranja mediodía suave para el modo claro
const tintColorLight = '#FF8A3D';
// Azul medianoche para el modo oscuro
const midnightBackground = '#0b132b';
const midnightSurface = '#1c2541';
const midnightAccent = '#3a506b';
const midnightPrimary = '#5bc0be';
const tintColorDark = midnightPrimary;

export default {
  light: {
    text: '#000',
    background: '#FFF7F0',
    tint: tintColorLight,
    tabIconDefault: '#d0c5bd',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#e6f0ff',
    background: midnightBackground,
    surface: midnightSurface,
    accent: midnightAccent,
    tint: tintColorDark,
    tabIconDefault: '#7a8aa0',
    tabIconSelected: tintColorDark,
  },
};
