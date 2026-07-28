import js from "@eslint/js"
import { defineConfig, globalIgnores } from "eslint/config"
import eslintConfigPrettier from "eslint-config-prettier/flat"
import reactHooks from "eslint-plugin-react-hooks"
import reactRefresh from "eslint-plugin-react-refresh"
import globals from "globals"
import tseslint from "typescript-eslint"

export default defineConfig([
  // `src/bones` is boneyard's generated output, `routeTree.gen.ts` the router's.
  globalIgnores(["dist", ".tanstack", "src/routeTree.gen.ts", "src/bones"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
  // Must stay last among the shared configs: turns off every rule that would
  // fight Prettier over formatting.
  eslintConfigPrettier,
  {
    // Import order is owned by @trivago/prettier-plugin-sort-imports, so ESLint
    // must not have an opinion on it.
    rules: {
      "sort-imports": "off",
      "import/order": "off",
    },
  },
  {
    // Route files export a `Route` object and keep their component local so
    // the TanStack Router code-splitter can extract it. The splitter injects
    // its own HMR handling, so this rule is a false positive here.
    files: ["src/routes/**/*.tsx"],
    rules: {
      "react-refresh/only-export-components": "off",
    },
  },
  {
    // shadcn components ship variants (`buttonVariants`) and context hooks
    // (`useSidebar`) alongside their components, by convention. Losing fast
    // refresh in the primitives isn't worth splitting every file in two.
    files: ["src/components/ui/**/*.tsx"],
    rules: {
      "react-refresh/only-export-components": "off",
    },
  },
])
