import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import jsxA11y from "eslint-plugin-jsx-a11y";
import tailwind from "eslint-plugin-tailwindcss";
import prettier from "eslint-config-prettier/flat";

export default defineConfig([
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
  js.configs.recommended,
  ...nextVitals,
  ...nextTs,
  // next already registers the jsx-a11y plugin; add its full recommended rule set
  { rules: jsxA11y.flatConfigs.recommended.rules },
  tailwind.configs.recommended,
  {
    settings: {
      tailwindcss: { cssConfigPath: "./src/app/globals.css" },
    },
    rules: {
      "react/prop-types": "off",
      "react/react-in-jsx-scope": "off",
      "@typescript-eslint/no-empty-function": "off",
    },
  },
  prettier,
]);
