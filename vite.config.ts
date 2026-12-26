import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from "@tailwindcss/vite";


// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Needed so the prerender step can import this package in Node.
  ssr: { noExternal: ["styled-components"] },
});
