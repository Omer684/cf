import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative paths so the site works at the root or inside a repo subfolder (e.g. username.github.io/cf/).
export default defineConfig({ plugins: [react()], base: './' });
