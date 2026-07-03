import tsParser from '@typescript-eslint/parser'
import tsPlugin from '@typescript-eslint/eslint-plugin'
import angular from 'angular-eslint'
import prettier from 'eslint-plugin-prettier'

export default [
  {
    files: ['**/*.ts'],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        project: './tsconfig.json',
      },
    },
    plugins: {
      '@typescript-eslint': tsPlugin,
      '@angular-eslint': angular.tsPlugin,
      prettier,
    },
    processor: angular.processInlineTemplates,
    rules: {
      ...tsPlugin.configs.recommended.rules,
      ...angular.configs.tsRecommended.rules,
      'prettier/prettier': 'error',
    },
  },

  {
    files: ['**/*.html'],
    languageOptions: {
      parser: angular.templateParser,
    },
    plugins: {
      '@angular-eslint/template': angular.templatePlugin,
    },
    rules: {
      ...angular.configs.templateRecommended.rules,
      ...angular.configs.templateAccessibility.rules,
    },
  },

  {
    ignores: [
      'dist/',
      'node_modules/',
      'build/',
      '**/*.spec.ts',
      'coverage/',
      'karma.conf.js',
    ],
  },
]
