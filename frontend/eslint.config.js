import globals from 'globals';
export default [{ files: ['**/*.{js,jsx}'], languageOptions: { ecmaVersion: 'latest', sourceType: 'module', parserOptions: { ecmaFeatures: { jsx: true } }, globals: globals.browser }, rules: { 'no-debugger': 'error', 'no-constant-condition': 'error', 'no-duplicate-case': 'error' } }];
