import { defineConfig } from "tsup";

import { baseConfig } from "../../config/tsup.base";

export default defineConfig({
    ...baseConfig,
    entry: ["src/index.ts"],
});
