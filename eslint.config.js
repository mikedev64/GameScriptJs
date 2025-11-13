import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default [
        {
                ignores: [
                        'node_modules/**',
                        'dist/**',
                        'build/**',
                        'coverage/**',
                        '*.min.js',
                        '.vscode/**',
                        'eslint.config.js',
                        'packages/**/*',
                ],
        },
        js.configs.recommended,
        ...tseslint.configs.recommended,
        {
                files: ['src/**/*.{ts,tsx}', 'packages/**/src/**/*.{ts,tsx}'],
                languageOptions: {
                        ecmaVersion: 'latest',
                        sourceType: 'module',
                        parserOptions: {
                                project: true,
                                tsconfigRootDir: import.meta.dirname,
                        },
                },
                rules: {
                        // Variables sin usar
                        '@typescript-eslint/no-unused-vars': [
                                'error',
                                {
                                        argsIgnorePattern: '^_',
                                        varsIgnorePattern: '^_',
                                        caughtErrorsIgnorePattern: '^_',
                                },
                        ],

                        // Prohibir el uso de 'any'
                        '@typescript-eslint/no-explicit-any': 'error',

                        // Mejores prácticas para TypeScript
                        '@typescript-eslint/no-var-requires': 'error',
                        '@typescript-eslint/explicit-function-return-type': 'warn',
                        '@typescript-eslint/explicit-module-boundary-types': 'warn',
                        '@typescript-eslint/no-empty-function': 'warn',
                        '@typescript-eslint/no-empty-interface': 'error',
                        '@typescript-eslint/prefer-nullish-coalescing': 'error',
                        '@typescript-eslint/prefer-optional-chain': 'error',
                        '@typescript-eslint/no-non-null-assertion': 'warn',
                        '@typescript-eslint/no-namespace': 'error',

                        // Mejores prácticas generales
                        'no-console': 'warn',
                        'no-debugger': 'error',
                        'no-alert': 'error',
                        'no-var': 'error',
                        'prefer-const': 'error',
                        'prefer-arrow-callback': 'error',
                        'arrow-spacing': 'error',
                        'no-duplicate-imports': 'error',
                        'no-useless-constructor': 'error',
                        'no-useless-rename': 'error',
                        'object-shorthand': 'error',
                        'prefer-destructuring': [
                                'error',
                                {
                                        array: true,
                                        object: true,
                                },
                                {
                                        enforceForRenamedProperties: false,
                                },
                        ],
                },
        },
        {
                files: ['**/*.{js,jsx}'],
                languageOptions: {
                        ecmaVersion: 'latest',
                        sourceType: 'module',
                },
                rules: {
                        // Mejores prácticas para JavaScript
                        'no-unused-vars': [
                                'error',
                                {
                                        argsIgnorePattern: '^_',
                                        varsIgnorePattern: '^_',
                                        caughtErrorsIgnorePattern: '^_',
                                },
                        ],
                        'no-console': 'warn',
                        'no-debugger': 'error',
                        'no-alert': 'error',
                        'no-var': 'error',
                        'prefer-const': 'error',
                        'prefer-arrow-callback': 'error',
                        'arrow-spacing': 'error',
                        'no-duplicate-imports': 'error',
                        'no-useless-constructor': 'error',
                        'no-useless-rename': 'error',
                        'object-shorthand': 'error',
                },
        },
        {
                files: ['vite.config.ts', 'packages/**/vite.*.config.ts', 'packages/**/forge.config.ts'],
                ...tseslint.configs.base,
                languageOptions: {
                        ecmaVersion: 'latest',
                        sourceType: 'module',
                },
                rules: {
                        'no-console': 'warn',
                        'prefer-const': 'error',
                        'no-var': 'error',
                },
        },
];
