import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import noComments from "./eslint-rules/no-comments.mjs";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["**/*.{js,jsx,mjs,cjs,ts,tsx}"],
    plugins: { local: { rules: { "no-comments": noComments } } },
    rules: { "local/no-comments": "error" },
  },
  {
    files: ["src/**/*.tsx"],
    rules: {
      "react/jsx-no-literals": ["error", { noStrings: false, allowedStrings: ["Maengdok", "Axel Baldocchi", ",", "|", "@", "/", "[", "]", "/[", "]/", "$", "();", "->"] }],
      "no-restricted-syntax": [
        "error",
        {
          selector: "JSXElement > JSXExpressionContainer > Literal[value=/[A-Za-z\\u00C0-\\uFFFF]{2}/]",
          message: "Visible text must come from next-intl.",
        },
        {
          selector:
            "JSXAttribute[name.name=/^(alt|title|aria-label|aria-description|aria-placeholder|aria-roledescription|placeholder|label)$/] > Literal",
          message: "Visible or accessible text must come from next-intl.",
        },
        {
          selector:
            "JSXAttribute[name.name=/^(alt|title|aria-label|aria-description|aria-placeholder|aria-roledescription|placeholder|label)$/] > JSXExpressionContainer > Literal",
          message: "Visible or accessible text must come from next-intl.",
        },
      ],
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
