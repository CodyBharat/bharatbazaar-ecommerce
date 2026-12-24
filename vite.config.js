import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite configuration for BharatBazaar.
// The React plugin gives us JSX support and fast refresh in development.
export default defineConfig({
  plugins: [react()],
});
