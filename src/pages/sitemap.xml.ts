import type { APIRoute } from 'astro';
import { SEO, SITE_URL } from '@/consts';
import { GALLERY_IMAGES } from '@/data/content';

const images = [
	SEO.poster,
	...GALLERY_IMAGES.map(({ base }) => `/images/${base}-1280.webp`),
];

/* Se genera en el build, que sale de cada push: `lastmod` se mantiene solo. */
export const GET: APIRoute = () =>
	new Response(
		`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
	<url>
		<loc>${SITE_URL}/</loc>
		<lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>
${images.map((src) => `		<image:image><image:loc>${SITE_URL}${src}</image:loc></image:image>`).join('\n')}
	</url>
</urlset>
`,
		{ headers: { 'Content-Type': 'application/xml' } },
	);
