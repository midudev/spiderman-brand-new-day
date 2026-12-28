// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import { modulePreload } from './src/integrations/module-preload';

// https://astro.build/config
export default defineConfig({
	site: 'https://www.spidermanbrandnewday.es',
	integrations: [modulePreload()],
	build: {
		// Una sola página: el CSS en el propio HTML ahorra dos peticiones que
		// bloqueaban el primer pintado.
		inlineStylesheets: 'always',
	},
	// Astro sirve las fuentes con hash en el nombre (cacheables para siempre) y
	// genera un fallback con sus mismas métricas para que el relevo no mueva nada.
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Anton',
			cssVariable: '--font-anton',
			options: {
				variants: [
					{
						weight: 400,
						style: 'normal',
						src: ['./src/assets/fonts/anton-latin.woff2'],
					},
				],
			},
		},
		{
			provider: fontProviders.local(),
			name: 'Inter',
			cssVariable: '--font-inter',
			options: {
				variants: [
					{
						weight: '100 900',
						style: 'normal',
						src: ['./src/assets/fonts/inter-latin.woff2'],
					},
				],
			},
		},
	],
	vite: {
		plugins: [tailwindcss()],
	},
});
