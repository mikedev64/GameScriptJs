import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
        build: {
                lib: {
                        // Punto de entrada de tu biblioteca
                        entry: resolve(__dirname, 'src/index.ts'),
                        name: 'GameScriptJs',
                        // Los nombres de archivo de salida para los diferentes formatos
                        fileName: format => `gamescript-js.${format}.js`,
                },
                outDir: 'dist/GameScriptJs',
                rollupOptions: {
                        // Asegúrate de externalizar las dependencias que no quieres
                        // empaquetar en tu biblioteca
                        external: [],
                        output: {
                                // Proporciona variables globales para usar en la build UMD
                                // para dependencias externalizadas
                                globals: {},
                        },
                },
                // Generar sourcemaps para depuración
                sourcemap: true,
                // Limpiar el directorio de salida antes de la build
                emptyOutDir: true,
        },
});
