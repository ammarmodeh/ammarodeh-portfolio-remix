import tseslint from "typescript-eslint";

export default [
  {
    ignores: ["build/**", "node_modules/**", ".cache/**"],
  },
  {
    files: ["**/*.{js,mjs,cjs,ts,tsx}"],
    languageOptions: {
      parser: tseslint.parser,
      ecmaVersion: "latest",
      sourceType: "module",
    },
  },
];
