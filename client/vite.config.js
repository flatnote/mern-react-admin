import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ["REACT_APP_", "VITE_"]);
  return {
    plugins: [react()],
    build: { outDir: "build" },
    resolve: {
      alias: {
        state: fileURLToPath(new URL("./src/state", import.meta.url)),
        scenes: fileURLToPath(new URL("./src/scenes", import.meta.url)),
        theme: fileURLToPath(new URL("./src/theme.js", import.meta.url)),
      },
    },
    define: {
      "process.env.REACT_APP_BASE_URL": JSON.stringify(
        env.VITE_API_BASE_URL || (mode === "development" && env.REACT_APP_BASE_URL) ||
          (mode === "development" ? "http://localhost:9000/" : "/")
      ),
    },
  };
});
