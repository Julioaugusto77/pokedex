/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Tokens derivados da direção de design "Pocket Scholar".
        background: '#f8f9fb',
        surface: '#ffffff',
        'surface-muted': '#f3f4f6',
        'surface-container': '#edeef0',
        primary: '#4648d4',
        'primary-soft': '#e1e0ff',
        'primary-container': '#6063ee',
        secondary: '#1b6b4f',
        'secondary-container': '#a6f2cf',
        ink: '#191c1e',
        'ink-soft': '#464554',
        outline: '#767586',
        'outline-variant': '#c7c4d7',
        danger: '#ba1a1a',
        'danger-soft': '#ffdad6',
      },
      borderRadius: {
        card: '24px',
        control: '16px',
      },
      fontFamily: {
        sans: ['Inter_400Regular'],
        inter: ['Inter_400Regular'],
        'inter-medium': ['Inter_500Medium'],
        'inter-semibold': ['Inter_600SemiBold'],
        'inter-bold': ['Inter_700Bold'],
      },
    },
  },
  plugins: [],
};
