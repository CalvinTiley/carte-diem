import globals from "globals";

import base from "./eslint.base";

export default [
    ...base,
    {
        files: ["../../services/**/src/**/*.ts"],
        languageOptions: {
            globals: globals.node,
            parserOptions: {
                ecmaFeatures: {
                    legacyDecorators: true,
                },
                ecmaVersion: "latest",
                sourceType: "module",
                tsconfigRootDir: process.cwd(),
            },
        },
    },
];
