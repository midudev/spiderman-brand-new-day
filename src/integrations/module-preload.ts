import { readdir, readFile, writeFile } from 'node:fs/promises';
import { posix } from 'node:path';
import type { AstroIntegration } from 'astro';

/** Imports estáticos de un chunk ya minificado: `import{a}from"./b.js"`, `import"./b.js"`. */
const STATIC_IMPORT = /(?:\bfrom|\bimport)\s*["'](\.{1,2}\/[^"']+\.js)["']/g;
const MODULE_SCRIPT = /<script type="module" src="(\/[^"]+\.js)"/g;

/**
 * Anuncia en el `<head>` los módulos que los scripts de la página importan.
 *
 * Astro emite un `<script type="module">` por componente y todos dependen de los
 * mismos chunks (GSAP, `lib/`). Sin esto el navegador los descubre en cascada:
 * HTML → script → chunk → chunk. Con `modulepreload` bajan todos a la vez.
 */
export function modulePreload(): AstroIntegration {
	return {
		name: 'module-preload',
		hooks: {
			'astro:build:done': async ({ dir }) => {
				const read = (path: string) =>
					readFile(new URL(`.${path}`, dir), 'utf8');

				const importsOf = async (path: string, found: Set<string>) => {
					for (const [, specifier] of (await read(path)).matchAll(
						STATIC_IMPORT,
					)) {
						const chunk = posix.join(posix.dirname(path), specifier);
						if (found.has(chunk)) continue;
						found.add(chunk);
						await importsOf(chunk, found);
					}
				};

				const files = await readdir(dir, { recursive: true });

				for (const file of files.filter((name) => name.endsWith('.html'))) {
					const html = await read(`/${file}`);
					const scripts = [...html.matchAll(MODULE_SCRIPT)].map(
						([, src]) => src,
					);
					const chunks = new Set<string>();
					for (const script of scripts) await importsOf(script, chunks);
					if (!chunks.size) continue;

					const links = [...chunks]
						.map((chunk) => `<link rel="modulepreload" href="${chunk}">`)
						.join('');
					await writeFile(
						new URL(file, dir),
						html.replace('</head>', () => `${links}</head>`),
					);
				}
			},
		},
	};
}
