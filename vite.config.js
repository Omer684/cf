import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Served from the domain root (username.github.io or a custom domain).
export default defineConfig({ plugins: [react()], base: './' });
