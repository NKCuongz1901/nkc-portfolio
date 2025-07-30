// import { dirname } from "path";
// import { fileURLToPath } from "url";
// import { FlatCompat } from "@eslint/eslintrc";

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = dirname(__filename);

// const compat = new FlatCompat({
//   baseDirectory: __dirname,
// });

// const eslintConfig = [
//   ...compat.extends("next/core-web-vitals", "next/typescript"),
//   rules: {
//     "@typescript-eslint/no-explicit-any": "off",
//     "@typescript-eslint/no-unused-vars": "off", 
// ];

// export default eslintConfig;
import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "off",  // Tắt cảnh báo về 'any'
      "@typescript-eslint/no-unused-vars": "off",  // Tắt cảnh báo về biến không sử dụng
      "@typescript-eslint/no-namespace": "off",  // Tắt cảnh báo về namespace
      "@typescript-eslint/ban-ts-comment": "off",  // Tắt cảnh báo về @ts-ignore/@ts-expect-error
      "react/no-unknown-property": "off",  // Tắt cảnh báo về unknown properties trong JSX
    }
  }
];

export default eslintConfig;
