import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import jsxA11y from "eslint-plugin-jsx-a11y";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";
import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    // One file per icon, all written by `pnpm icons:build`: the types and the
    // `--check` of the build cover them. Both `icon.tsx` are written by hand.
    ignores: [
      "dist/**",
      "registry/*/components/icons/*.tsx",
      "!registry/*/components/icons/icon.tsx",
      "registry/default/components/icons/animated/*.tsx",
      "!registry/default/components/icons/animated/icon.tsx",
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
    rules: {
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      "@typescript-eslint/consistent-type-imports": "error",
      "no-console": ["warn", { allow: ["warn", "error"] }],
    },
  },
  {
    files: ["**/*.tsx"],
    ...reactHooks.configs.flat["recommended-latest"],
  },
  {
    // This code is copied into other people's projects, so accessibility
    // problems here become their problems. Hold it to the stricter bar.
    files: ["registry/default/**/*.tsx"],
    ...jsxA11y.flatConfigs.strict,
  },
  {
    // React Native icons run in an app, where the DOM does not exist.
    files: ["registry/native/components/**/*.tsx"],
    rules: {
      "no-restricted-globals": [
        "error",
        ...["document", "localStorage", "matchMedia", "getComputedStyle"].map((name) => ({
          name,
          message: "Not available in React Native.",
        })),
      ],
    },
  },
  {
    files: ["registry/native/*.js", "registry/native/tests/**"],
    languageOptions: { globals: { ...globals.jest } },
    rules: { "@typescript-eslint/no-require-imports": "off" },
  },
  {
    // CLI scripts report through stdout on purpose.
    files: ["scripts/**/*.ts", "tests/fixtures/*/src/render.tsx"],
    rules: { "no-console": "off" },
  },
  prettier
);
