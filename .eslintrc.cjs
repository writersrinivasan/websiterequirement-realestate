// File: .eslintrc.cjs
/** @type {import("eslint").Linter.Config} */
module.exports = {
  extends: [
    'next/core-web-vitals',
    'prettier',
  ],
  rules: {
    '@typescript-eslint/no-unused-vars': 'off',
    '@typescript-eslint/no-explicit-any': 'off',
    'react/prop-types': 'off',
    'react/react-in-jsx-scope': 'off',
  },
  ignorePatterns: ['*.config.js', '*.config.ts', 'node_modules/', '.next/', 'vitest.setup.ts'],
  env: {
    browser: true,
    node: true,
    es6: true,
  },
};
