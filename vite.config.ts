// import { defineConfig } from "vite";
// import { resolve } from "path";

// export default defineConfig({
//   build: {
//     lib: {
//       entry: resolve(__dirname, "src/project-5/index.ts"),

//       name: "CashRegister",
//       fileName: "index",
//       formats: ["es"],
//     },
//     rollupOptions: {
//       // Preserve directory structure
//       output: {
//         preserveModules: false, // Set to false to bundle into a single file
//         inlineDynamicImports: true,
//       },
//     },
//     minify: false,
//     outDir: "dist",
//     emptyOutDir: true,
//     sourcemap: true,
//   },
// });

import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  build: {
    lib: {
      // Define multiple entry points
      entry: {
        "project-1": resolve(__dirname, "src/project-1/index.ts"),
        "project-2": resolve(__dirname, "src/project-2/index.ts"),
        "project-3": resolve(__dirname, "src/project-3/index.ts"),
        "project-4": resolve(__dirname, "src/project-4/index.ts"),
        "project-5": resolve(__dirname, "src/project-5/index.ts"),
      },
      formats: ["es"],
    },
    rollupOptions: {
      output: {
        preserveModules: false, // Bundle each project into single file
        // inlineDynamicImports: true,
        entryFileNames: "[name]/index.js", // Output to project-specific folders
      },
    },
    minify: false, // Keep code readable
    outDir: "dist",
    emptyOutDir: true,
    sourcemap: true,
  },
});
