import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite is the tool that runs this React project on the laptop.
export default defineConfig({
  plugins: [react()],
});
