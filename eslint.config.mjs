import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
export default [
  ...nextVitals,
  ...nextTypescript,
  {
    ignores: [
      "**/.next/**",
      "**/next-env.d.ts",
      "**/node_modules/**",
      "References/**",
      ".private/**",
      "tmp/**",
    ],
  },
  {
    settings: {
      next: {
        rootDir: [
          "apps/website",
          "apps/onboarding",
          "apps/workspace",
          "apps/operations",
        ],
      },
    },
    rules: {
      "no-restricted-imports": [
        "error",
        { patterns: ["**/services/**", "**/References/**", "**/.private/**"] },
      ],
    },
  },
];
