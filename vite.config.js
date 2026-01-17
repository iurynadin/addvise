import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
    base: './', // Usa caminhos relativos
    build: {
        rollupOptions: {
            input: {
                main: resolve(__dirname, 'index.html'),
                sobre: resolve(__dirname, 'sobre.html'),
                produtos: resolve(__dirname, 'produtos.html'),
                agenda: resolve(__dirname, 'agenda.html'),
                detalhe: resolve(__dirname, 'detalhe.html'),
            }
        }
    }
});