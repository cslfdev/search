import { defineConfig } from "oxlint";

export default defineConfig({
  plugins: ["typescript", "react", "nextjs", "import"],
  categories: { correctness: "error", suspicious: "warn" },
  options: { typeAware: true },
  ignorePatterns: [".next", "next-env.d.ts"],
  rules: {
    "react/react-in-jsx-scope": "off",
    "react/rules-of-hooks": "error",
    "react/exhaustive-deps": "error",
    "import/no-unassigned-import": [
      "warn",
      { allow: ["**/*.css", "@fontsource-variable/**"] },
    ],
    "typescript/no-floating-promises": "error",
    "typescript/no-misused-promises": "error",
    "typescript/await-thenable": "error",
    "typescript/switch-exhaustiveness-check": "error",
    "typescript/consistent-return": "off",
  },
});
