import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import solid from 'eslint-plugin-solid/configs/recommended';
import prettier from 'eslint-config-prettier';
import globals from 'globals';

export default tseslint.config(
  { ignores: ['dist/**', 'release/**', 'node_modules/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  { ...solid, files: ['**/*.{ts,tsx,js,jsx}'] },
  { languageOptions: { globals: { ...globals.browser, ...globals.node } } },
  prettier,
);
