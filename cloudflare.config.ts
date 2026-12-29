import { defineConfig } from 'cf/config';

// Aquí no se indica la carpeta de los archivos: es el argumento de
// `cf deploy ./dist`. Los dominios se gestionan en el panel de Cloudflare.
export default defineConfig({
	worker: {
		name: 'spiderman-brand-new-day',
		compatibilityDate: '2026-07-29',
		assets: {
			// Por defecto es "none": las rutas que no existen devuelven un 404 con el
			// cuerpo vacío y dist/404.html no se llega a servir.
			notFoundHandling: '404-page',
		},
	},
});
