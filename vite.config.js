import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import glsl from 'vite-plugin-glsl';
import svgLoader from 'vite-svg-loader';

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        glsl(),
        svgLoader({
            defaultImport: 'component',
        }),
    ],
    resolve: {
        alias: {
            '@app': fileURLToPath(new URL('./src', import.meta.url)),
            '@icons': fileURLToPath(
                new URL('./src/assets/icons', import.meta.url),
            ),
            '@minibin': fileURLToPath(
                new URL('./src/minibin', import.meta.url),
            ),
            '@shaders': fileURLToPath(
                new URL('./src/shaders', import.meta.url),
            ),
        },
    },
});
