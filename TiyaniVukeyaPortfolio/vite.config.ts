import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// base './' makes built file paths relative, so the site also works in a subfolder (e.g. GitHub Pages).
export default defineConfig({ base: './', plugins: [react()] });
