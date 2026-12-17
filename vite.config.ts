import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { readFileSync } from "node:fs";
import path from "path";
import { componentTagger } from "lovable-tagger";

// Versão instalada do widget: a tag <script> dos snippets fixa a mesma que a landing usa e testou.
// Lida do node_modules porque o pacote não exporta o próprio package.json.
const easychatVersion: string = JSON.parse(
  readFileSync(path.resolve(__dirname, "node_modules/@ejunior95/easy-chat/package.json"), "utf8"),
).version;

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  define: {
    __EASYCHAT_VERSION__: JSON.stringify(easychatVersion),
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
