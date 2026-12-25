import globals from 'globals';
export default [{ files: ['**/*.js'], languageOptions: { ecmaVersion: 'latest', sourceType: 'module', globals: globals.node }, rules: { 'no-debugger': 'error', 'no-constant-condition': 'error', 'no-duplicate-case': 'error' } }];
