import { FlatCompat } from "@eslint/eslintrc";

const compat = new FlatCompat({ baseDirectory: import.meta.dirname });

export default [
  { ignores: [".next/**", "out/**", "node_modules/**", "scripts/**", "src/templates/**"] },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      // Les gabarits reçoivent des valeurs calculées de types variés (voir src/lib/dc.ts).
      "@typescript-eslint/no-explicit-any": "off",
    },
  },
];
