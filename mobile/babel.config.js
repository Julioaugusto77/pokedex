module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ['babel-preset-expo', { jsxImportSource: 'nativewind' }],
      'nativewind/babel',
    ],
    plugins: [
      // Reanimated 4 usa o plugin do react-native-worklets, que deve ser
      // sempre o ÚLTIMO plugin. (Substitui o antigo 'react-native-reanimated/plugin'.)
      'react-native-worklets/plugin',
    ],
  };
};
