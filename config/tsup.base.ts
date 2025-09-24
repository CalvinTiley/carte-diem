import { defineConfig } from "tsup";

export const baseConfig = defineConfig({
    dts: true,
    format: ["cjs", "esm"],
    sourcemap: true,
    target: "es2020",
});
