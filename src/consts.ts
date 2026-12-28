import { CAST } from '@/data/content';

export const SITE_URL = 'https://www.spidermanbrandnewday.es';

/** Compra de entradas (Sony Pictures España). */
export const TICKETS_URL = 'https://sonypictures.es/pelicula/spiderman-brand-new-day';

/**
 * Tráilers en YouTube (embed nocookie), uno por vídeo de la sección #videos.
 * Las claves coinciden con los `id` de `VIDEOS` en `data/content.ts`.
 *
 * `uploadDate` (con zona horaria, que Google la exige) y `duration` salen de la
 * ficha de cada vídeo en YouTube y alimentan los `VideoObject` del JSON-LD.
 */
export const TRAILERS_YOUTUBE = {
	'nuevo-trailer': {
		id: 'o8EccyRIwQQ',
		start: 0,
		uploadDate: '2026-06-17T12:03:20-07:00',
		duration: 'PT2M34S'
	},
	'trailer-oficial': {
		id: 'owfWVJoxXR4',
		start: 25,
		uploadDate: '2026-03-18T04:08:33-07:00',
		duration: 'PT2M33S'
	},
	'trailer-final': {
		id: '02c9Lp5EN6c',
		start: 0,
		uploadDate: '2026-07-22T00:10:31-07:00',
		duration: 'PT2M30S'
	}
} as const;

export const TRAILER_OFICIAL = TRAILERS_YOUTUBE['trailer-oficial'];

export const SEO = {
	siteName: 'Spider-Man: Brand New Day',
	movieTitle: 'Spider-Man: Brand New Day',
	title: 'Spider-Man: Brand New Day | Reparto, tráiler y dónde verla',
	description:
		'Spider-Man: Brand New Day se estrenó en España el 29 de julio de 2026. Descubre el reparto, la duración, el tráiler y dónde ver la película.',
	author: 'Sony Pictures',
	keywords:
		'Spider-Man, Brand New Day, Tom Holland, Zendaya, Marvel, cine, estreno, tráiler, entradas, Destin Daniel Cretton',
	/** Apaisada y en JPEG: es lo que admiten todas las redes sin recortar. */
	image: '/images/og-1200x630.jpg',
	imageAlt:
		'Spider-Man salta entre los rascacielos de Nueva York sobre un grupo de ninjas, junto al título Brand New Day',
	imageWidth: 1200,
	imageHeight: 630,
	poster: '/images/poster-870.webp',
	releaseDateISO: '2026-07-29',
	/** Versión original. La extendida del 4 de diciembre dura 152 minutos. */
	durationMinutes: 145,
	writers: ['Chris McKenna', 'Erik Sommers'],
	composer: 'Michael Giacchino',
	productionCompanies: ['Columbia Pictures', 'Marvel Studios', 'Pascal Pictures'],
	sameAs: [
		'https://www.imdb.com/title/tt22084616/',
		'https://en.wikipedia.org/wiki/Spider-Man:_Brand_New_Day'
	],
	director: 'Destin Daniel Cretton',
	actors: CAST.map((actor) => actor.name)
} as const;

export interface Section {
	id: string;
	label: string;
}

/** Secciones de la página, en orden. El indicador del menú se apoya en esta lista. */
export const SECTIONS: Section[] = [
	{ id: 'trailer', label: 'Trailer' },
	{ id: 'estreno', label: 'Estreno' },
	{ id: 'sinopsis', label: 'Sinopsis' },
	{ id: 'videos', label: 'Videos' },
	{ id: 'galeria', label: 'Galería' },
	{ id: 'partners', label: 'Partners' }
];

/** Clases compartidas por las píldoras y los botones redondos de la UI fija; se ordena de forma manual, prettier-plugin-tailwindcss no toca constantes de string. */
export const PILL =
	'bg-neutral-dark/60 text-neutral-white backdrop-blur-md transition-colors hover:bg-neutral-dark/80';
