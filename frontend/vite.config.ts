import react from "@vitejs/plugin-react";
import tailwindcss from "tailwindcss";
import autoprefixer from "autoprefixer";
import { defineConfig } from "vite";

/** La taille de police racine de la page hôte ne doit pas changer l'échelle de l'interface. */
const remToPx = {
  postcssPlugin: "rem-to-px",
  Declaration(decl: { value: string }) {
    if (decl.value.includes("rem")) {
      decl.value = decl.value.replace(/(-?[\d.]+)rem/g, (_, n) => `${parseFloat(n) * 16}px`);
    }
  },
};

export default defineConfig({
  plugins: [react()],
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  css: { postcss: { plugins: [tailwindcss(), remToPx, autoprefixer()] } },
  build: {
    outDir: "../custom_components/hanode/frontend",
    emptyOutDir: true,
    lib: { entry: "src/main.tsx", formats: ["es"], fileName: () => "hanode-panel.js" },
    chunkSizeWarningLimit: 900,
  },
});