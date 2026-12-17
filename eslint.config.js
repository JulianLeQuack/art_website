import js from "@eslint/js";
import ts from "typescript-eslint";
export default [
  {
    ignores: [
      "dist/**",
      "coverage/**",
      "test-results/**",
      "playwright-report/**",
      ".specify/**",
      ".agents/**",
      ".claude/**",
    ],
  },
  js.configs.recommended,
  ...ts.configs.recommended,
];
