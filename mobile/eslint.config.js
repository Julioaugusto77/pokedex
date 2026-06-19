// Flat config (ESLint 9+) — padrão a partir do Expo SDK 53/54.
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const eslintConfigPrettier = require('eslint-config-prettier');

module.exports = defineConfig([
  expoConfig,
  eslintConfigPrettier,
  {
    ignores: ['dist/*', 'node_modules/*', '.expo/*', 'expo-env.d.ts'],
  },
  {
    rules: {
      // Falso positivo conhecido com o import default do axios (axios.create).
      'import/no-named-as-default-member': 'off',
    },
  },
]);
