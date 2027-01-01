import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
import qcm from './outils/qcm-plugin.js';

// Produit un seul fichier dist/index.html, ouvrable d'un double-clic
export default defineConfig({ plugins: [qcm(), react(), tailwindcss(), viteSingleFile()] });
