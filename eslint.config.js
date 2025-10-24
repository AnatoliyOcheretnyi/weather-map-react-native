import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import importPlugin from 'eslint-plugin-import';
import reactHooks from 'eslint-plugin-react-hooks';
import tseslint from 'typescript-eslint';

export default [
  js.configs.recommended,
  ...tseslint.configs.recommended,

  {
    plugins: {
      'react-hooks': reactHooks,
      import: importPlugin,
    },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      'import/order': [
        'warn',
        {
          'newlines-between': 'always',
          alphabetize: { order: 'asc' },
        },
      ],
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      // Можна лишити увімкненим глобально
      '@typescript-eslint/no-var-requires': 'error',
      '@typescript-eslint/no-require-imports': 'error',
      'import/no-commonjs': 'error',
      'import/no-dynamic-require': 'error',
    },
  },

  {
    files: [
      '**/jest.setup.{ts,tsx,js,jsx}',
      '**/jest-setup.{ts,tsx,js,jsx}',
      '**/jest/**',
      '**/__tests__/**',
      'jest/**',
      'jest.setup.ts',
      'jest/setup.ts',
    ],
    rules: {
      '@typescript-eslint/no-var-requires': 'off',
      '@typescript-eslint/no-require-imports': 'off',
      'import/no-commonjs': 'off',
      'import/no-dynamic-require': 'off',
    },
  },

  prettier,
];
