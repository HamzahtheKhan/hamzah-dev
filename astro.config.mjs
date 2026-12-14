import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://hamzahkhan.dev",
  vite: {
    plugins: [tailwindcss()],
  },
});
