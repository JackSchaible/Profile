import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";
import js from "@eslint/js";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import prettierRecommended from "eslint-plugin-prettier/recommended";
import unicorn from "eslint-plugin-unicorn";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended,
});

// The original config mixed legacy "extends" with flat-only plugins, which
// made `next lint` fail before it checked a single file. Same rules, flat form.
const eslintConfig = [
  { ignores: [".next/**", "out/**", "next-env.d.ts", "**/*.mjs"] },
  js.configs.recommended,
  ...tsPlugin.configs["flat/recommended-type-checked"],
  unicorn.configs["flat/recommended"],
  prettierRecommended,
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        sourceType: "module",
        ecmaVersion: 2022,
        project: "./tsconfig.json",
      },
    },
    rules: {
      // JavaScript strictness
      "no-console": "warn",
      "no-debugger": "error",
      "no-var": "error",
      "prefer-const": "error",
      eqeqeq: ["error", "always"],
      curly: ["error", "all"],
      "no-unused-vars": ["off"], // Disabled in favor of TS version
      "consistent-return": "error",
      "default-case": "error",
      "no-fallthrough": "error",
      "no-implicit-coercion": "error",

      // TypeScript strictness
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/explicit-function-return-type": [
        "error",
        { allowExpressions: false },
      ],
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/consistent-type-definitions": ["error", "interface"],

      // Unicorn rules
      "unicorn/prevent-abbreviations": "off", // often too aggressive
      "unicorn/filename-case": [
        "error",
        {
          cases: {
            camelCase: true,
            pascalCase: true,
          },
          // Next.js requires this exact file name.
          ignore: [/^not-found\.tsx$/],
        },
      ],

      // Prettier
      "prettier/prettier": "error",
    },
  },
];

export default eslintConfig;
