import pluginJs from "@eslint/js";
import perfectionist from "eslint-plugin-perfectionist";
import tseslint from "typescript-eslint";

export default tseslint.config(
    pluginJs.configs.recommended,
    ...tseslint.configs.recommended,
    {
        ignores: ["**/dist/**", "**/node_modules/**", "eslint.*.ts"],
    },
    {
        files: ["**/*.ts"],
        plugins: { perfectionist },
        rules: {
            "@typescript-eslint/consistent-type-imports": [
                "error",
                { disallowTypeAnnotations: true, prefer: "type-imports" },
            ],
            "perfectionist/sort-enums": [
                "error",
                { order: "asc", type: "alphabetical" },
            ],
            "perfectionist/sort-interfaces": [
                "error",
                { order: "asc", type: "alphabetical" },
            ],
            "perfectionist/sort-objects": [
                "error",
                { order: "asc", type: "alphabetical" },
            ],
            "perfectionist/sort-imports": [
                "error",
                {
                    type: "natural",
                    order: "asc",
                    "newlines-between": "always",
                    groups: [
                        ["builtin", "external"],
                        ["internal"],
                        ["parent", "sibling"],
                        ["index"],
                        ["style"],
                    ],
                },
            ],
        },
    },
);
