// @ts-check
import js from "@eslint/js";
import astro from "eslint-plugin-astro";
import globals from "globals";
import tseslint from "typescript-eslint";

export default tseslint.config(
	{
		// Build output, generated types and the pre-Astro React code are not linted
		ignores: ["dist/", ".astro/", ".vercel/", "node_modules/", "src_legacy/"],
	},
	js.configs.recommended,
	...tseslint.configs.recommended,
	// Parses .astro files (frontmatter as TypeScript) and adds Astro-specific rules
	...astro.configs.recommended,
	{
		languageOptions: {
			globals: { ...globals.browser, ...globals.node },
		},
	},
);
